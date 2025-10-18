import mongoose, { Schema, type Document } from "mongoose"

export interface IFeeDiscount extends Document {
  tenantId: string
  studentId?: string
  type: "percentage" | "fixed_amount"
  value: number
  reason: string
  applicableComponents: string[] // categories or component IDs
  validFrom: Date
  validTo: Date
  approvedBy: string
  approvedAt: Date
  status: "active" | "inactive" | "expired"
  currentUsage: number
  createdAt: Date
  updatedAt: Date
}

const FeeDiscountSchema = new Schema<IFeeDiscount>(
  {
    tenantId: { type: String, index: true, required: true },
    studentId: { type: String, index: true },
    type: { type: String, enum: ["percentage", "fixed_amount"], required: true },
    value: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true },
    applicableComponents: [{ type: String }],
    validFrom: { type: Date, required: true },
    validTo: { type: Date, required: true },
    approvedBy: { type: String, required: true },
    approvedAt: { type: Date, required: true },
    status: { type: String, enum: ["active", "inactive", "expired"], default: "active" },
    currentUsage: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export const FeeDiscountModel =
  mongoose.models.FeeDiscount || mongoose.model<IFeeDiscount>("FeeDiscount", FeeDiscountSchema)
