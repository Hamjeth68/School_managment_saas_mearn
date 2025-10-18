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

const EmployeeSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    employeeId: { type: String, required: true, index: true },
    firstName: { type: String, required: true, index: true },
    lastName: { type: String, required: true, index: true },
    email: { type: String, required: true, index: true },
    phone: String,
    department: { type: String, index: true },
    position: String,
    employmentType: { type: String, enum: ["full-time", "part-time", "contract", "temporary"], default: "full-time" },
    joinDate: Date,
    salary: { type: Number, default: 0 },
    status: { type: String, enum: ["active", "inactive", "on-leave"], default: "active", index: true },
    address: AddressSchema,
    isDeleted: { type: Boolean, default: false, index: true },
    createdBy: String,
    lastModifiedBy: String,
  },
  { timestamps: true },
)

EmployeeSchema.index({ tenantId: 1, employeeId: 1 }, { unique: true })
EmployeeSchema.index({ firstName: "text", lastName: "text", email: "text", employeeId: "text", department: "text" })

export const Employee = model("Employee", EmployeeSchema)
