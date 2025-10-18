import mongoose, { Schema, type Document } from "mongoose"

export interface IFeeCollection extends Document {
  tenantId: string
  name: string
  periodFrom: Date
  periodTo: Date
  totalAssigned: number
  totalCollected: number
  totalPending: number
  status: "open" | "closed"
  createdAt: Date
  updatedAt: Date
}

const FeeCollectionSchema = new Schema<IFeeCollection>(
  {
    tenantId: { type: String, index: true, required: true },
    name: { type: String, required: true },
    periodFrom: { type: Date, required: true },
    periodTo: { type: Date, required: true },
    totalAssigned: { type: Number, default: 0 },
    totalCollected: { type: Number, default: 0 },
    totalPending: { type: Number, default: 0 },
    status: { type: String, enum: ["open", "closed"], default: "open" },
  },
  { timestamps: true },
)

export const FeeCollectionModel =
  mongoose.models.FeeCollection || mongoose.model<IFeeCollection>("FeeCollection", FeeCollectionSchema)
