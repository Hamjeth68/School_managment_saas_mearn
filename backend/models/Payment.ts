import mongoose, { Schema, type Document } from "mongoose"

export interface IPayment extends Document {
  tenantId: string
  studentId: string
  feeStructureIds: string[] // IDs within account.feeStructures
  amount: number
  currency: string
  paymentMethod: "cash" | "card" | "upi" | "bank-transfer" | "online"
  transactionId?: string
  receiptNumber: string
  status: "pending" | "completed" | "failed" | "verified"
  paymentDate: Date
  meta?: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

const PaymentSchema = new Schema<IPayment>(
  {
    tenantId: { type: String, index: true, required: true },
    studentId: { type: String, index: true, required: true },
    feeStructureIds: [{ type: String }],
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "INR" },
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "upi", "bank-transfer", "online"],
      required: true,
    },
    transactionId: { type: String },
    receiptNumber: { type: String, required: true, index: true },
    status: { type: String, enum: ["pending", "completed", "failed", "verified"], default: "completed" },
    paymentDate: { type: Date, default: Date.now },
    meta: { type: Object },
  },
  { timestamps: true },
)

export const PaymentModel = mongoose.models.Payment || mongoose.model<IPayment>("Payment", PaymentSchema)
