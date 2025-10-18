import mongoose, { Schema, type Document } from "mongoose"

export interface IFeeStructureItem {
  id: string // internal ID for this structure item
  category: string
  componentId?: string
  amount: number
  dueDate: Date
  paidAmount: number
  pendingAmount: number
  status: "pending" | "overdue" | "paid" | "partial"
}

export interface IFeeAccount extends Document {
  tenantId: string
  studentId: string
  academicYear: string
  totalFeeAssigned: number
  totalFeePaid: number
  totalPendingAmount: number
  totalOverdueAmount: number
  feeStructures: IFeeStructureItem[]
  paymentHistory: string[] // Payment IDs
  discounts: string[] // FeeDiscount IDs
  lateFees: string[] // LateFee IDs
  status: "current" | "closed"
  lastPaymentDate?: Date
  nextDueDate?: Date
  createdAt: Date
  updatedAt: Date
}

const FeeStructureSchema = new Schema<IFeeStructureItem>(
  {
    id: { type: String, required: true },
    category: { type: String, required: true },
    componentId: { type: String },
    amount: { type: Number, required: true, min: 0 },
    dueDate: { type: Date, required: true },
    paidAmount: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    status: { type: String, enum: ["pending", "overdue", "paid", "partial"], default: "pending" },
  },
  { _id: false },
)

const FeeAccountSchema = new Schema<IFeeAccount>(
  {
    tenantId: { type: String, index: true, required: true },
    studentId: { type: String, index: true, required: true },
    academicYear: { type: String, required: true },
    totalFeeAssigned: { type: Number, default: 0 },
    totalFeePaid: { type: Number, default: 0 },
    totalPendingAmount: { type: Number, default: 0 },
    totalOverdueAmount: { type: Number, default: 0 },
    feeStructures: [FeeStructureSchema],
    paymentHistory: [{ type: String }],
    discounts: [{ type: String }],
    lateFees: [{ type: String }],
    status: { type: String, enum: ["current", "closed"], default: "current" },
    lastPaymentDate: { type: Date },
    nextDueDate: { type: Date },
  },
  { timestamps: true },
)

export const FeeAccountModel = mongoose.models.FeeAccount || mongoose.model<IFeeAccount>("FeeAccount", FeeAccountSchema)
