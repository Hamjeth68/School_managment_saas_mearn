import { Schema, model } from "mongoose"

const ContactInfoSchema = new Schema(
  {
    phone: String,
    email: { type: String, required: true },
    website: String,
    fax: String,
  },
  { _id: false }
)

const AddressSchema = new Schema(
  {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, required: true },
  },
  { _id: false }
)

const SubscriptionSchema = new Schema(
  {
    plan: { type: String, enum: ["basic", "standard", "premium"], default: "basic" },
    status: { type: String, enum: ["active", "inactive", "suspended", "trial"], default: "trial" },
    startDate: { type: Date, default: Date.now },
    endDate: Date,
    maxStudents: { type: Number, default: 100 },
    maxTeachers: { type: Number, default: 10 },
    features: { type: [String], default: [] },
  },
  { _id: false }
)

const SchoolSchema = new Schema(
  {
    tenantId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    displayName: { type: String, required: true },
    description: String,
    establishedYear: Number,
    schoolType: { type: String, enum: ["public", "private", "charter", "international"], default: "private" },
    address: { type: AddressSchema, required: true },
    contactInfo: { type: ContactInfoSchema, required: true },
    logo: String,
    domain: String, // Custom domain for the school
    settings: {
      timezone: { type: String, default: "UTC" },
      currency: { type: String, default: "USD" },
      language: { type: String, default: "en" },
      academicYearStart: { type: String, default: "April" },
      weekStartsOn: { type: String, enum: ["Monday", "Sunday"], default: "Monday" },
    },
    subscription: { type: SubscriptionSchema, required: true },
    isActive: { type: Boolean, default: true },
    createdBy: String, // SaaS Owner ID who created this school
    lastModifiedBy: String,
  },
  { timestamps: true }
)

SchoolSchema.index({ name: "text", displayName: "text" })

export const School = model("School", SchoolSchema)