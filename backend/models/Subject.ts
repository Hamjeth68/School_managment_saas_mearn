import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface ISubject extends Document {
  tenantId?: string
  name: string
  code: string
  department?: string
  gradeLevels?: string[]
  active: boolean
  createdAt: Date
  updatedAt: Date
}

const SubjectSchema = new Schema<ISubject>(
  {
    tenantId: { type: String, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true },
    department: { type: String },
    gradeLevels: [{ type: String }],
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const Subject: Model<ISubject> = mongoose.models.Subject || mongoose.model<ISubject>("Subject", SubjectSchema)
