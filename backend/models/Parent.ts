import { Schema, model } from "mongoose"

const AddressSchema = new Schema(
  {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
  { _id: false }
)

const EmergencyContactSchema = new Schema(
  {
    name: String,
    relationship: String,
    phone: String,
    email: String,
  },
  { _id: false }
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
  { _id: false }
)

const ParentSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    parentId: { type: String, required: true, index: true },
    firstName: { type: String, required: true, index: "text" },
    lastName: { type: String, required: true, index: "text" },
    email: { type: String, required: true, index: true },
    phone: { type: String, required: true },
    alternatePhone: String,
    dateOfBirth: Date,
    gender: { type: String, enum: ["male", "female", "other", "prefer-not-to-say"], default: "other" },
    address: AddressSchema,
    occupation: String,
    employer: String,
    workPhone: String,
    annualIncome: Number,
    relationship: { type: String, enum: ["father", "mother", "guardian"], required: true },
    studentIds: { type: [String], default: [], index: true }, // Array of student IDs this parent is associated with
    emergencyContact: EmergencyContactSchema,
    avatar: String,
    documents: { type: [DocumentSchema], default: [] },
    preferences: {
      language: { type: String, default: "en" },
      communicationMethod: { type: String, enum: ["email", "sms", "both"], default: "email" },
      notifications: {
        attendance: { type: Boolean, default: true },
        grades: { type: Boolean, default: true },
        fees: { type: Boolean, default: true },
        events: { type: Boolean, default: true },
        assignments: { type: Boolean, default: true },
      },
    },
    isDeleted: { type: Boolean, default: false },
    createdBy: String,
    lastModifiedBy: String,
  },
  { timestamps: true }
)

ParentSchema.index({
  firstName: "text",
  lastName: "text",
  email: "text",
  parentId: "text",
})

ParentSchema.index({ tenantId: 1, parentId: 1 }, { unique: true })

export const Parent = model("Parent", ParentSchema)