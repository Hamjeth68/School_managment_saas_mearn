import type { Request, Response } from "express"
import { Grade } from "../models/Grade"
import { CurriculumUnit } from "../models/CurriculumUnit"
import { AcademicCalendarEvent } from "../models/CalendarEvent"
import { Subject } from "../models/Subject"
import { ClassModel } from "../models/Class"
import {
  gradeCreateSchema,
  gradeUpdateSchema,
  gradeBulkUpdateSchema,
  curriculumUnitCreateSchema,
  curriculumUnitUpdateSchema,
  calendarEventCreateSchema,
  calendarEventUpdateSchema,
  subjectCreateSchema,
  subjectUpdateSchema,
  classCreateSchema,
  classUpdateSchema,
} from "../validators/academic"
import { asyncHandler } from "../utils/asyncHandler"

const tenantFilter = (req: Request) =>
  req.headers["x-tenant-id"] ? { tenantId: String(req.headers["x-tenant-id"]) } : {}

export class AcademicController {
  // Grades
  static getGrades = asyncHandler(async (req: Request, res: Response) => {
    const { classId, subjectId } = req.query as { classId?: string; subjectId?: string }
    const filter: any = { ...tenantFilter(req) }
    if (classId) filter.classId = classId
    if (subjectId) filter.subjectId = subjectId
    const items = await Grade.find(filter).sort({ createdAt: -1 }).lean()
    res.json(items)
  })

  static createGrade = asyncHandler(async (req: Request, res: Response) => {
    const parsed = gradeCreateSchema.parse(req.body)
    const doc = await Grade.create({ ...parsed, ...tenantFilter(req) })
    res.status(201).json(doc)
  })

  static updateGrade = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    const parsed = gradeUpdateSchema.parse(req.body)
    const doc = await Grade.findOneAndUpdate({ _id: id, ...tenantFilter(req) }, parsed, {
      new: true,
    })
    res.json(doc)
  })

  static deleteGrade = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    await Grade.deleteOne({ _id: id, ...tenantFilter(req) })
    res.json({ success: true })
  })

  static bulkUpdateGrades = asyncHandler(async (req: Request, res: Response) => {
    const { grades } = gradeBulkUpdateSchema.parse(req.body)
    const results = await Promise.all(
      grades.map((g) =>
        Grade.findOneAndUpdate({ _id: g.id, ...tenantFilter(req) }, { $set: { ...g, id: undefined } }, { new: true }),
      ),
    )
    res.json(results)
  })

  // Curriculum
  static getCurriculumUnits = asyncHandler(async (req: Request, res: Response) => {
    const { subjectId, gradeLevel } = req.query as { subjectId?: string; gradeLevel?: string }
    const filter: any = { ...tenantFilter(req) }
    if (subjectId) filter.subjectId = subjectId
    if (gradeLevel) filter.gradeLevel = gradeLevel
    const items = await CurriculumUnit.find(filter).sort({ unitNumber: 1 }).lean()
    res.json(items)
  })

  static createCurriculumUnit = asyncHandler(async (req: Request, res: Response) => {
    const parsed = curriculumUnitCreateSchema.parse(req.body)
    const doc = await CurriculumUnit.create({ ...parsed, ...tenantFilter(req) })
    res.status(201).json(doc)
  })

  static updateCurriculumUnit = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    const parsed = curriculumUnitUpdateSchema.parse(req.body)
    const doc = await CurriculumUnit.findOneAndUpdate({ _id: id, ...tenantFilter(req) }, parsed, { new: true })
    res.json(doc)
  })

  static deleteCurriculumUnit = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    await CurriculumUnit.deleteOne({ _id: id, ...tenantFilter(req) })
    res.json({ success: true })
  })

  // Calendar
  static getCalendarEvents = asyncHandler(async (req: Request, res: Response) => {
    const { startDate, endDate } = req.query as { startDate?: string; endDate?: string }
    const filter: any = { ...tenantFilter(req) }
    if (startDate || endDate) {
      filter.startDate = {}
      if (startDate) filter.startDate.$gte = new Date(startDate)
      if (endDate) filter.startDate.$lte = new Date(endDate)
    }
    const items = await AcademicCalendarEvent.find(filter).sort({ startDate: 1 }).lean()
    res.json(items)
  })

  static createCalendarEvent = asyncHandler(async (req: Request, res: Response) => {
    const parsed = calendarEventCreateSchema.parse(req.body)
    const doc = await AcademicCalendarEvent.create({ ...parsed, ...tenantFilter(req) })
    res.status(201).json(doc)
  })

  static updateCalendarEvent = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    const parsed = calendarEventUpdateSchema.parse(req.body)
    const doc = await AcademicCalendarEvent.findOneAndUpdate({ _id: id, ...tenantFilter(req) }, parsed, { new: true })
    res.json(doc)
  })

  static deleteCalendarEvent = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    await AcademicCalendarEvent.deleteOne({ _id: id, ...tenantFilter(req) })
    res.json({ success: true })
  })

  // Subjects
  static getSubjects = asyncHandler(async (req: Request, res: Response) => {
    const items = await Subject.find({ ...tenantFilter(req) })
      .sort({ name: 1 })
      .lean()
    res.json(items)
  })

  static createSubject = asyncHandler(async (req: Request, res: Response) => {
    const parsed = subjectCreateSchema.parse(req.body)
    const exists = await Subject.findOne({ code: parsed.code, ...tenantFilter(req) })
    if (exists) return res.status(409).json({ error: "Subject code already exists" })
    const doc = await Subject.create({ ...parsed, ...tenantFilter(req) })
    res.status(201).json(doc)
  })

  static updateSubject = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    const parsed = subjectUpdateSchema.parse(req.body)
    const doc = await Subject.findOneAndUpdate({ _id: id, ...tenantFilter(req) }, parsed, { new: true })
    res.json(doc)
  })

  // Classes
  static getClasses = asyncHandler(async (req: Request, res: Response) => {
    const items = await ClassModel.find({ ...tenantFilter(req) })
      .sort({ name: 1 })
      .lean()
    res.json(items)
  })

  static createClass = asyncHandler(async (req: Request, res: Response) => {
    const parsed = classCreateSchema.parse(req.body)
    const doc = await ClassModel.create({ ...parsed, ...tenantFilter(req) })
    res.status(201).json(doc)
  })

  static updateClass = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params
    const parsed = classUpdateSchema.parse(req.body)
    const doc = await ClassModel.findOneAndUpdate({ _id: id, ...tenantFilter(req) }, parsed, { new: true })
    res.json(doc)
  })

  // Analytics
  static getGradeAnalytics = asyncHandler(async (req: Request, res: Response) => {
    const { classId } = req.query as { timeRange?: string; classId?: string }
    const match: any = { ...tenantFilter(req) }
    if (classId) match.classId = classId

    const distribution = await Grade.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$grade",
          count: { $sum: 1 },
        },
      },
      { $project: { grade: "$_id", count: 1, _id: 0 } },
    ])

    const total = distribution.reduce((acc, d) => acc + (d.count || 0), 0) || 1
    const distributionWithPct = distribution.map((d) => ({
      grade: d.grade || "N/A",
      count: d.count,
      percentage: Math.round((d.count / total) * 1000) / 10,
    }))

    const subjectPerformance = await Grade.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$subjectId",
          avg: { $avg: { $divide: ["$score", "$total"] } },
        },
      },
      {
        $project: {
          subject: "$_id",
          average: { $round: [{ $multiply: ["$avg", 100] }, 1] },
          _id: 0,
          trend: { $literal: "stable" },
        },
      },
      { $sort: { average: -1 } },
    ])

    const classPerformance = await Grade.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$classId",
          avg: { $avg: { $divide: ["$score", "$total"] } },
          studentCount: { $addToSet: "$studentId" },
        },
      },
      {
        $project: {
          className: "$_id",
          average: { $round: [{ $multiply: ["$avg", 100] }, 1] },
          studentCount: { $size: "$studentCount" },
          _id: 0,
        },
      },
      { $sort: { average: -1 } },
    ])

    res.json({
      distribution: distributionWithPct,
      subjectPerformance,
      classPerformance,
    })
  })

  static getCurriculumProgress = asyncHandler(async (req: Request, res: Response) => {
    const match: any = { ...tenantFilter(req) }
    const units = await CurriculumUnit.find(match).lean()
    const overall =
      units.length === 0
        ? 0
        : Math.round((units.reduce((acc, u) => acc + (u.progress || 0), 0) / units.length) * 10) / 10

    const bySubjectMap = new Map<string, { total: number; completed: number }>()
    units.forEach((u) => {
      const key = u.subjectId || "unknown"
      const curr = bySubjectMap.get(key) || { total: 0, completed: 0 }
      curr.total += 1
      curr.completed += u.progress || 0
      bySubjectMap.set(key, curr)
    })
    const bySubject = Array.from(bySubjectMap.entries()).map(([subject, v]) => ({
      subject,
      progress: Math.round((v.completed / v.total) * 10) / 10,
      unitsCompleted: Math.round((v.completed / 100) * v.total),
      totalUnits: v.total,
    }))

    // upcoming deadlines: next 30 days by endDate
    const now = new Date()
    const soon = new Date()
    soon.setDate(now.getDate() + 30)
    const upcoming = units
      .filter((u) => u.endDate && u.endDate >= now && u.endDate <= soon)
      .slice(0, 10)
      .map((u) => ({
        title: u.title,
        date: u.endDate!.toISOString(),
        subject: u.subjectId,
      }))

    res.json({
      overall,
      bySubject,
      upcomingDeadlines: upcoming,
    })
  })
}
