import { Schema, model } from "mongoose"

const BaseAccount = {
  loginId: { type: String, required: true },
  passwordHash: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  lastLogin: Date,
  loginAttempts: { type: Number, default: 0 },
  lockedUntil: Date,
  passwordResetToken: String,
  passwordResetExpiry: Date,
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: String,
  tenantId: { type: String, required: true, index: true },
}

// SaaS Owner Account - manages the entire platform
const SaasOwnerAccountSchema = new Schema(
  {
    ...BaseAccount,
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    permissions: { type: [String], default: ["create_schools", "manage_subscriptions", "view_analytics"] },
    tenantId: { type: String, default: "saas_platform", index: true }, // Override to use platform tenant
  },
  { timestamps: true }
)

SaasOwnerAccountSchema.index({ loginId: 1 }, { unique: true })

// School Admin Account - manages a specific school
const SchoolAdminAccountSchema = new Schema(
  {
    ...BaseAccount,
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    schoolId: { type: String, required: true, index: true }, // Links to School model
    permissions: { type: [String], default: ["manage_teachers", "manage_students", "manage_parents", "view_reports"] },
  },
  { timestamps: true }
)

SchoolAdminAccountSchema.index({ tenantId: 1, loginId: 1 }, { unique: true })

const StudentAccountSchema = new Schema(
  {
    ...BaseAccount,
    studentId: { type: String, required: true, index: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
  },
  { timestamps: true },
)

StudentAccountSchema.index({ tenantId: 1, loginId: 1 }, { unique: true })

const ParentAccountSchema = new Schema(
  {
    ...BaseAccount,
    parentId: { type: String, required: true, index: true },
    studentIds: { type: [String], default: [] },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
  },
  { timestamps: true },
)

ParentAccountSchema.index({ tenantId: 1, loginId: 1 }, { unique: true })

const TeacherAccountSchema = new Schema(
  {
    ...BaseAccount,
    teacherId: { type: String, required: true, index: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
  },
  { timestamps: true },
)

TeacherAccountSchema.index({ tenantId: 1, loginId: 1 }, { unique: true })

export const StudentAccount = model("StudentAccount", StudentAccountSchema)
export const ParentAccount = model("ParentAccount", ParentAccountSchema)
export const TeacherAccount = model("TeacherAccount", TeacherAccountSchema)
export const SaasOwnerAccount = model("SaasOwnerAccount", SaasOwnerAccountSchema)
export const SchoolAdminAccount = model("SchoolAdminAccount", SchoolAdminAccountSchema)
