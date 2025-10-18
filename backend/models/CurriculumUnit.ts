import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface ICurriculumUnit extends Document {
  tenantId?: string
  subjectId: string
  title: string
  description?: string
  gradeLevel?: string
  unitNumber?: number
  objectives?: string[]
  resources?: string[]
  startDate?: Date
  endDate?: Date
  progress?: number // 0..100
  createdAt: Date
  updatedAt: Date
}

const CurriculumUnitSchema = new Schema<ICurriculumUnit>(
  {
    tenantId: { type: String, index: true },
    subjectId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    gradeLevel: { type: String },
    unitNumber: { type: Number },
    objectives: [{ type: String }],
    resources: [{ type: String }],
    startDate: { type: Date },
    endDate: { type: Date },
    progress: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export const CurriculumUnit: Model<ICurriculumUnit> =
  mongoose.models.CurriculumUnit || mongoose.model<ICurriculumUnit>("CurriculumUnit", CurriculumUnitSchema)
