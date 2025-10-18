import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface IClass extends Document {
  tenantId?: string
  name: string // e.g., "Grade 10-A"
  gradeLevel?: string // e.g., "10"
  section?: string // e.g., "A"
  homeroomTeacherId?: string
  capacity?: number
  subjectIds?: string[]
  createdAt: Date
  updatedAt: Date
}

const ClassSchema = new Schema<IClass>(
  {
    tenantId: { type: String, index: true },
    name: { type: String, required: true },
    gradeLevel: { type: String },
    section: { type: String },
    homeroomTeacherId: { type: String },
    capacity: { type: Number },
    subjectIds: [{ type: String }],
  },
  { timestamps: true },
)

export const ClassModel: Model<IClass> = mongoose.models.ClassModel || mongoose.model<IClass>("Class", ClassSchema)
