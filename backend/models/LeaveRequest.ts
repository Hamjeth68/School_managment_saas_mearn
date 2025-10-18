import { Schema, model } from "mongoose"

const LeaveRequestSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    requesterType: { type: String, enum: ["teacher", "employee"], required: true, index: true },
    requesterId: { type: String, required: true, index: true }, // teacher.employeeId or employee.employeeId
    type: {
      type: String,
      enum: ["sick", "casual", "earned", "unpaid", "maternity", "paternity", "other"],
      default: "casual",
      index: true,
    },
    reason: String,
    startDate: { type: Date, required: true, index: true },
    endDate: { type: Date, required: true, index: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
    appliedAt: { type: Date, default: () => new Date(), index: true },
    reviewedAt: Date,
    reviewedBy: String,
    comments: String,
  },
  { timestamps: true },
)

LeaveRequestSchema.index({ tenantId: 1, status: 1, startDate: -1 })
LeaveRequestSchema.index({ tenantId: 1, requesterType: 1, requesterId: 1, appliedAt: -1 })

export const LeaveRequest = model("LeaveRequest", LeaveRequestSchema)
