import mongoose, { Schema, type Document } from "mongoose"

export interface ILateFee extends Document {
  tenantId: string
  studentId: string
  feeStructureId?: string
  rule: "fixed" | "percentage" | "per-day"
  value: number
  computedAmount: number
  fromDate: Date
  toDate?: Date
  appliedAt?: Date
  status: "calculated" | "applied" | "waived"
  createdAt: Date
  updatedAt: Date
}

const LateFeeSchema = new Schema<ILateFee>(
  {
    tenantId: { type: String, index: true, required: true },
    studentId: { type: String, index: true, required: true },
    feeStructureId: { type: String },
    rule: { type: String, enum: ["fixed", "percentage", "per-day"], default: "per-day" },
    value: { type: Number, min: 0, required: true },
    computedAmount: { type: Number, min: 0, default: 0 },
    fromDate: { type: Date, required: true },
    toDate: { type: Date },
    appliedAt: { type: Date },
    status: { type: String, enum: ["calculated", "applied", "waived"], default: "calculated" },
  },
  { timestamps: true },
)

export const LateFeeModel = mongoose.models.LateFee || mongoose.model<ILateFee>("LateFee", LateFeeSchema)
