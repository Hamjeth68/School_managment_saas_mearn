import mongoose, { Schema, type Document } from "mongoose"

export interface IFeeReport extends Document {
  tenantId: string
  type: string
  filters: Record<string, any>
  format: "pdf" | "excel" | "csv"
  status: "generating" | "ready" | "failed"
  filePath?: string
  generatedAt?: Date
  createdAt: Date
  updatedAt: Date
}

const FeeReportSchema = new Schema<IFeeReport>(
  {
    tenantId: { type: String, index: true, required: true },
    type: { type: String, required: true },
    filters: { type: Object, default: {} },
    format: { type: String, enum: ["pdf", "excel", "csv"], default: "pdf" },
    status: { type: String, enum: ["generating", "ready", "failed"], default: "generating" },
    filePath: { type: String },
    generatedAt: { type: Date },
  },
  { timestamps: true },
)

export const FeeReportModel = mongoose.models.FeeReport || mongoose.model<IFeeReport>("FeeReport", FeeReportSchema)
