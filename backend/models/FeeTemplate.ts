import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface IFeeGenerationRule {
  condition: string // e.g., "grade=10", "transport=true"
  adjustments: Array<{ type: "percentage" | "fixed"; value: number }>
}

export interface IFeeTemplate extends Document {
  tenantId: string
  name: string
  academicYear: string
  applicableGrades: string[]
  components: Array<{
    componentId: Types.ObjectId
    amountOverride?: number
    dueDayOfMonth?: number
    dueDate?: Date
  }>
  rules: IFeeGenerationRule[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const FeeTemplateSchema = new Schema<IFeeTemplate>(
  {
    tenantId: { type: String, index: true, required: true },
    name: { type: String, required: true },
    academicYear: { type: String, required: true },
    applicableGrades: [{ type: String, index: true }],
    components: [
      {
        componentId: { type: Schema.Types.ObjectId, ref: "FeeComponent", required: true },
        amountOverride: { type: Number },
        dueDayOfMonth: { type: Number, min: 1, max: 31 },
        dueDate: { type: Date },
      },
    ],
    rules: [
      {
        condition: { type: String, required: true },
        adjustments: [{ type: { type: String }, value: { type: Number } }],
      },
    ],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export const FeeTemplateModel =
  mongoose.models.FeeTemplate || mongoose.model<IFeeTemplate>("FeeTemplate", FeeTemplateSchema)
