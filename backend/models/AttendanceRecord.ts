import mongoose, { Schema, type Document, type Model } from "mongoose"

export type AttendanceStatus = "present" | "absent" | "late" | "excused"

export interface IAttendanceRecord extends Document {
  tenantId: string
  studentId: string
  classId: string
  date: Date // normalized to day (00:00 UTC)
  status: AttendanceStatus
  notes?: string
  markedBy: string
  markedAt: Date
  source?: "manual" | "qr" | "biometric"
  sessionId?: string
  location?: { lat: number; lng: number }
  createdAt: Date
  updatedAt: Date
}

const AttendanceRecordSchema = new Schema<IAttendanceRecord>(
  {
    tenantId: { type: String, required: true, index: true },
    studentId: { type: String, required: true, index: true },
    classId: { type: String, required: true, index: true },
    date: { type: Date, required: true, index: true },
    status: { type: String, enum: ["present", "absent", "late", "excused"], required: true },
    notes: String,
    markedBy: { type: String, required: true },
    markedAt: { type: Date, required: true },
    source: { type: String, enum: ["manual", "qr", "biometric"], default: "manual" },
    sessionId: { type: String },
    location: { lat: Number, lng: Number },
  },
  { timestamps: true },
)

// Unique: one record per tenant/student/class/day
AttendanceRecordSchema.index(
  { tenantId: 1, studentId: 1, classId: 1, date: 1 },
  { unique: true, name: "uniq_record_per_day" },
)

// Compound for fast querying summaries and deltas
AttendanceRecordSchema.index({ tenantId: 1, classId: 1, date: 1, updatedAt: 1 })
AttendanceRecordSchema.index({ tenantId: 1, studentId: 1, date: 1, updatedAt: 1 })

export const AttendanceRecord: Model<IAttendanceRecord> =
  mongoose.models.AttendanceRecord || mongoose.model<IAttendanceRecord>("AttendanceRecord", AttendanceRecordSchema)
