import mongoose, { Schema, type Types } from "mongoose"

export interface DepartmentDoc {
  _id: Types.ObjectId
  orgId?: string
  name: string
  code?: string
  headEmployeeId?: Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const DepartmentSchema = new Schema<DepartmentDoc>(
  {
    orgId: { type: String, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, trim: true },
    headEmployeeId: { type: Schema.Types.ObjectId, ref: "Employee" },
  },
  { timestamps: true },
)

DepartmentSchema.index({ orgId: 1, name: 1 }, { unique: true, sparse: true })

export default mongoose.models.Department || mongoose.model<DepartmentDoc>("Department", DepartmentSchema)
