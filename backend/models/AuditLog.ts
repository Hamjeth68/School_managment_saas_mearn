import { Schema, model } from "mongoose"

const AuditLogSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    entityType: { type: String, enum: ["student", "parent", "account"], required: true },
    entityId: { type: String, required: true },
    action: { type: String, enum: ["create", "update", "delete", "login", "logout", "password_reset"], required: true },
    changes: Schema.Types.Mixed,
    performedBy: { type: String, required: true },
    performedAt: { type: Date, default: () => new Date() },
    ipAddress: String,
    userAgent: String,
    reason: String,
  },
  { timestamps: true },
)

export const AuditLog = model("AuditLog", AuditLogSchema)
