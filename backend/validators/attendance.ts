import { z } from "zod"

export const attendanceRecordSchema = z.object({
  studentId: z.string(),
  classId: z.string(),
  date: z.coerce.date(), // ISO or number
  status: z.enum(["present", "absent", "late", "excused"]),
  notes: z.string().optional(),
  source: z.enum(["manual", "qr", "biometric"]).optional(),
  sessionId: z.string().optional(),
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
})

export const bulkAttendanceSchema = z.object({
  records: z.array(attendanceRecordSchema).min(1).max(2000), // batch limit
})

export const classQuerySchema = z.object({
  classId: z.string(),
  date: z.coerce.date(),
  page: z.string().optional(),
  limit: z.string().optional(),
})

export const summaryQuerySchema = z.object({
  classId: z.string(),
  date: z.coerce.date(),
})

export const studentStatsQuerySchema = z.object({
  studentId: z.string(),
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
})

export const qrSessionCreateSchema = z.object({
  classId: z.string(),
  durationMinutes: z.number().min(5).max(240).default(30),
})

export const qrScanSchema = z.object({
  token: z.string(),
  studentId: z.string(),
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
})

export const deltaSyncQuerySchema = z.object({
  classId: z.string(),
  since: z.coerce.date().optional(), // updatedAt > since
  limit: z.coerce.number().optional(),
})
