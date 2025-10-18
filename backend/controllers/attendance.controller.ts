import type { Request, Response } from "express"
import { AttendanceRecord } from "../models/AttendanceRecord"
import { QRSession } from "../models/QRSession"
import { asyncHandler } from "../utils/asyncHandler"
import { getPagination } from "../utils/pagination"
import { TTLCache } from "../utils/cache"
import { sendWithETag, notModified } from "../utils/etag"
import {
  bulkAttendanceSchema,
  classQuerySchema,
  summaryQuerySchema,
  studentStatsQuerySchema,
  qrSessionCreateSchema,
  qrScanSchema,
  deltaSyncQuerySchema,
} from "../validators/attendance"
import { customAlphabet } from "nanoid"

const cache = new TTLCache<any>(30_000, 2000) // 30s TTL for summaries/stats
const nanoid = customAlphabet("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 24)

function normalizeDay(d: Date) {
  // normalize to 00:00:00 UTC for uniqueness
  const dt = new Date(d)
  dt.setUTCHours(0, 0, 0, 0)
  return dt
}

// POST /api/attendance/records/bulk
export const bulkUpsert = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const markedBy = (req.headers["x-user-id"] as string) || "system"
  const parsed = bulkAttendanceSchema.parse(req.body)

  const ops = parsed.records.map((r) => {
    const day = normalizeDay(r.date)
    return {
      updateOne: {
        filter: { tenantId, studentId: r.studentId, classId: r.classId, date: day },
        update: {
          $set: {
            status: r.status,
            notes: r.notes,
            source: r.source || "manual",
            sessionId: r.sessionId,
            location: r.location,
            markedBy,
            markedAt: new Date(),
          },
          $setOnInsert: {
            tenantId,
            studentId: r.studentId,
            classId: r.classId,
            date: day,
          },
        },
        upsert: true,
      },
    }
  })

  const result = await AttendanceRecord.bulkWrite(ops, { ordered: false })
  // Invalidate caches for affected classIds and students for today
  const classIds = Array.from(new Set(parsed.records.map((r) => r.classId)))
  const studentIds = Array.from(new Set(parsed.records.map((r) => r.studentId)))
  for (const classId of classIds) cache.del(`summary:${tenantId}:${classId}:`)
  for (const studentId of studentIds) cache.del(`stats:${tenantId}:${studentId}:`)

  return res.json({ ok: true, upserted: result.upsertedCount, modified: result.modifiedCount })
})

// GET /api/attendance/records?classId=&date=
export const getClassRecords = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const q = classQuerySchema.parse(req.query)
  const { page, limit, skip } = getPagination(q, 50, 200)
  const day = normalizeDay(q.date)

  const [items, total] = await Promise.all([
    AttendanceRecord.find({ tenantId, classId: q.classId, date: day })
      .sort({ studentId: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    AttendanceRecord.countDocuments({ tenantId, classId: q.classId, date: day }),
  ])

  const payload = { page, limit, total, items }
  if (notModified(Object.fromEntries(req.headers as any), payload)) {
    return res.status(304).end()
  }
  return sendWithETag(res, payload)
})

// GET /api/attendance/summary?classId=&date=
export const getClassSummary = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const q = summaryQuerySchema.parse(req.query)
  const day = normalizeDay(q.date)
  const cacheKey = `summary:${tenantId}:${q.classId}:${day.toISOString()}`
  const cached = cache.get(cacheKey)
  if (cached && notModified(Object.fromEntries(req.headers as any), cached)) {
    return res.status(304).end()
  }
  if (cached) return sendWithETag(res, cached)

  const agg = await AttendanceRecord.aggregate([
    { $match: { tenantId, classId: q.classId, date: day } },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ])

  const counts: Record<string, number> = { present: 0, absent: 0, late: 0, excused: 0 }
  agg.forEach((g) => (counts[g._id] = g.count))

  const total = counts.present + counts.absent + counts.late + counts.excused
  const summary = {
    classId: q.classId,
    date: day,
    presentCount: counts.present,
    absentCount: counts.absent,
    lateCount: counts.late,
    excusedCount: counts.excused,
    totalStudents: total,
  }
  cache.set(cacheKey, summary)
  return sendWithETag(res, summary)
})

// GET /api/attendance/stats/student/:studentId?from=&to=
export const getStudentStats = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const studentId = req.params.studentId
  const q = studentStatsQuerySchema.parse(req.query)
  const from = q.from ? normalizeDay(q.from) : new Date(0)
  const to = q.to ? normalizeDay(q.to) : new Date()

  const cacheKey = `stats:${tenantId}:${studentId}:${from.toISOString()}:${to.toISOString()}`
  const cached = cache.get(cacheKey)
  if (cached && notModified(Object.fromEntries(req.headers as any), cached)) {
    return res.status(304).end()
  }
  if (cached) return sendWithETag(res, cached)

  const agg = await AttendanceRecord.aggregate([
    { $match: { tenantId, studentId, date: { $gte: from, $lte: to } } },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ])

  const counts: Record<string, number> = { present: 0, absent: 0, late: 0, excused: 0 }
  agg.forEach((g) => (counts[g._id] = g.count))
  const totalDays = counts.present + counts.absent + counts.late + counts.excused
  const attendancePercentage = totalDays ? Math.round((counts.present / totalDays) * 1000) / 10 : 0

  const payload = {
    studentId,
    totalDays,
    presentDays: counts.present,
    absentDays: counts.absent,
    lateDays: counts.late,
    excusedDays: counts.excused,
    attendancePercentage,
  }
  cache.set(cacheKey, payload)
  return sendWithETag(res, payload)
})

// POST /api/attendance/qr/session
export const createQRSession = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const userId = (req.headers["x-user-id"] as string) || "system"
  const body = qrSessionCreateSchema.parse(req.body)
  const token = nanoid()
  const expiresAt = new Date(Date.now() + body.durationMinutes * 60 * 1000)

  const session = await QRSession.create({
    tenantId,
    classId: body.classId,
    token,
    expiresAt,
    createdBy: userId,
  })

  return res.json({ token: session.token, expiresAt: session.expiresAt })
})

// POST /api/attendance/qr/scan
export const scanQR = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const userId = (req.headers["x-user-id"] as string) || "system"
  const body = qrScanSchema.parse(req.body)

  const session = await QRSession.findOne({ token: body.token, tenantId })
  if (!session) return res.status(400).json({ ok: false, error: "INVALID_TOKEN" })
  if (session.expiresAt.getTime() < Date.now()) return res.status(400).json({ ok: false, error: "EXPIRED" })

  const today = normalizeDay(new Date())
  await AttendanceRecord.updateOne(
    { tenantId, studentId: body.studentId, classId: session.classId, date: today },
    {
      $set: {
        status: "present",
        source: "qr",
        sessionId: session.token,
        location: body.location,
        markedBy: userId,
        markedAt: new Date(),
      },
      $setOnInsert: {
        tenantId,
        studentId: body.studentId,
        classId: session.classId,
        date: today,
      },
    },
    { upsert: true },
  )

  cache.del(`summary:${tenantId}:${session.classId}:`)
  cache.del(`stats:${tenantId}:${body.studentId}:`)

  return res.json({ ok: true })
})

// GET /api/attendance/sync?classId=&since=
export const deltaSync = asyncHandler(async (req: Request, res: Response) => {
  const tenantId = (req as any).tenantId as string
  const q = deltaSyncQuerySchema.parse({ ...req.query, limit: Number(req.query.limit || 500) })
  const since = q.since ? new Date(q.since) : new Date(0)

  const docs = await AttendanceRecord.find({
    tenantId,
    classId: q.classId,
    updatedAt: { $gt: since },
  })
    .sort({ updatedAt: 1 })
    .limit(q.limit!)
    .lean()

  const payload = { serverTime: new Date(), items: docs }
  if (notModified(Object.fromEntries(req.headers as any), payload)) {
    return res.status(304).end()
  }
  return sendWithETag(res, payload)
})
