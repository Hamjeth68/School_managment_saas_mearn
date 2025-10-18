import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface IGrade extends Document {
  tenantId?: string
  studentId: string
  classId?: string
  subjectId?: string
  assignment?: string
  score: number
  total: number
  grade?: string // e.g., A, B+
  date?: Date
  teacherId?: string
  term?: string // e.g., "Fall 2025"
  createdAt: Date
  updatedAt: Date
}

const GradeSchema = new Schema<IGrade>(
  {
    tenantId: { type: String, index: true },
    studentId: { type: String, required: true, index: true },
    classId: { type: String, index: true },
    subjectId: { type: String, index: true },
    assignment: { type: String },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    grade: { type: String },
    date: { type: Date },
    teacherId: { type: String },
    term: { type: String },
  },
  { timestamps: true },
)

export const Grade: Model<IGrade> = mongoose.models.Grade || mongoose.model<IGrade>("Grade", GradeSchema)
