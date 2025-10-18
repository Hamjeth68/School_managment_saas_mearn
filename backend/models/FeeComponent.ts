import mongoose, { Schema, type Document } from "mongoose"

export interface IFeeComponent extends Document {
  tenantId: string
  name: string
  category: string
  amount: number
  frequency: "one-time" | "monthly" | "term"
  taxPercentage?: number
  accountHead?: string
  description?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const FeeComponentSchema = new Schema<IFeeComponent>(
  {
    tenantId: { type: String, index: true, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    frequency: { type: String, enum: ["one-time", "monthly", "term"], default: "one-time" },
    taxPercentage: { type: Number, default: 0 },
    accountHead: { type: String },
    description: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const FeeComponentModel =
  mongoose.models.FeeComponent || mongoose.model<IFeeComponent>("FeeComponent", FeeComponentSchema)
