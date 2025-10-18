import { Schema, model } from "mongoose"

const AddressSchema = new Schema(
  {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
  { _id: false },
)

const EmploymentInfoSchema = new Schema(
  {
    department: { type: String, index: true },
    position: String,
    subjects: { type: [String], default: [] },
    joinDate: Date,
    salary: { type: Number, default: 0 },
    employmentType: { type: String, enum: ["full-time", "part-time", "contract", "temporary"], default: "full-time" },
    status: { type: String, enum: ["active", "inactive", "on-leave"], default: "active" },
    workSchedule: String,
  },
  { _id: false },
)

const QualificationSchema = new Schema(
  {
    degree: String,
    institution: String,
    year: Number,
    certifications: { type: [String], default: [] },
  },
  { _id: false },
)

const EmergencyContactSchema = new Schema(
  {
    name: String,
    relationship: String,
    phone: String,
    email: String,
  },
  { _id: false },
)

const DocumentSchema = new Schema(
  {
    id: { type: String, required: true },
    type: { type: String, default: "other" },
    name: String,
    url: String,
    uploadedAt: Date,
    uploadedBy: String,
    verified: { type: Boolean, default: false },
    verifiedAt: Date,
  },
  { _id: false },
)

const TeacherSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    employeeId: { type: String, required: true, index: true },
    firstName: { type: String, required: true, index: "text" },
    lastName: { type: String, required: true, index: "text" },
    email: { type: String, required: true, index: true },
    phone: String,
    dateOfBirth: Date,
    gender: { type: String, enum: ["male", "female", "other", "prefer-not-to-say"], default: "other" },
    address: AddressSchema,
    employmentInfo: EmploymentInfoSchema,
    qualifications: { type: [QualificationSchema], default: [] },
    emergencyContact: EmergencyContactSchema,
    avatar: String,
    bio: String,
    specializations: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    experience: { type: Number, default: 0 },
    documents: { type: [DocumentSchema], default: [] },
    isDeleted: { type: Boolean, default: false },
    createdBy: String,
    lastModifiedBy: String,
  },
  { timestamps: true },
)

TeacherSchema.index({
  firstName: "text",
  lastName: "text",
  email: "text",
  employeeId: "text",
})

export const Teacher = model("Teacher", TeacherSchema)
