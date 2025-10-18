import mongoose, { Schema, type Types } from "mongoose"

export interface PositionDoc {
  _id: Types.ObjectId
  orgId?: string
  title: string
  code?: string
  level?: string
  createdAt: Date
  updatedAt: Date
}

const PositionSchema = new Schema<PositionDoc>(
  {
    orgId: { type: String, index: true },
    title: { type: String, required: true, trim: true },
    code: { type: String, trim: true },
    level: { type: String, trim: true },
  },
  { timestamps: true },
)

PositionSchema.index({ orgId: 1, title: 1 }, { unique: true, sparse: true })

export default mongoose.models.Position || mongoose.model<PositionDoc>("Position", PositionSchema)
