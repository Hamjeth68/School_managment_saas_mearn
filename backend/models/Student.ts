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

const ParentInfoSchema = new Schema(
  {
    fatherName: { type: String, required: true },
    fatherOccupation: String,
    fatherPhone: String,
    fatherEmail: String,
    motherName: { type: String, required: true },
    motherOccupation: String,
    motherPhone: String,
    motherEmail: String,
    guardianName: String,
    guardianRelation: String,
    guardianPhone: { type: String, required: true },
    guardianEmail: { type: String, required: true },
    annualIncome: Number,
  },
  { _id: false },
)

const AcademicInfoSchema = new Schema(
  {
    grade: { type: String, required: true, index: true },
    section: { type: String, required: true, index: true },
    rollNumber: { type: String, required: true },
    admissionDate: { type: Date, required: true },
    admissionNumber: { type: String, required: true },
    previousSchool: String,
    status: {
      type: String,
      enum: ["active", "inactive", "graduated", "transferred", "suspended"],
      default: "active",
      index: true,
    },
    academicYear: { type: String, required: true, index: true },
    stream: String,
    subjects: [String],
  },
  { _id: false },
)

const MedicalInfoSchema = new Schema(
  {
    bloodGroup: String,
    allergies: [String],
    medications: [String],
    medicalConditions: [String],
    emergencyContact: String,
    doctorName: String,
    doctorPhone: String,
    insuranceDetails: String,
  },
  { _id: false },
)

const TransportInfoSchema = new Schema(
  {
    busRoute: String,
    pickupPoint: String,
    dropPoint: String,
    transportFee: Number,
  },
  { _id: false },
)

const HostelInfoSchema = new Schema(
  {
    isHostelite: { type: Boolean, required: true, default: false },
    roomNumber: String,
    hostelBlock: String,
    hostelFee: Number,
  },
  { _id: false },
)

const FeeStructureSchema = new Schema(
  {
    id: { type: String, required: true },
    category: String,
    amount: Number,
    dueDate: Date,
    isOptional: Boolean,
    description: String,
    academicYear: String,
    grade: String,
    isRecurring: Boolean,
    frequency: String,
    lateFeeAmount: Number,
    lateFeeGracePeriod: Number,
    discountEligible: Boolean,
    taxApplicable: Boolean,
    taxPercentage: Number,
    createdAt: Date,
    updatedAt: Date,
    createdBy: String,
    isActive: Boolean,
  },
  { _id: false },
)

const PaymentRecordSchema = new Schema(
  {
    id: { type: String, required: true },
    studentId: String,
    feeStructureId: String,
    amount: Number,
    paymentDate: Date,
    paymentMethod: String,
    transactionId: String,
    receiptNumber: String,
    description: String,
    status: String,
    paidBy: String,
    collectedBy: String,
    bankDetails: {
      bankName: String,
      accountNumber: String,
      ifscCode: String,
      chequeNumber: String,
      chequeBankName: String,
    },
    lateFeeApplied: Number,
    discountApplied: Number,
    taxAmount: Number,
    netAmount: Number,
    remarks: String,
    attachments: [String],
    createdAt: Date,
    updatedAt: Date,
    verifiedBy: String,
    verifiedAt: Date,
  },
  { _id: false },
)

const ScholarshipSchema = new Schema(
  {
    id: { type: String, required: true },
    name: String,
    amount: Number,
    percentage: Number,
    validFrom: Date,
    validTo: Date,
    criteria: String,
    studentId: String,
    approvedBy: String,
    approvedAt: Date,
    status: String,
    applicableCategories: [String],
    maxBeneficiaries: Number,
    currentBeneficiaries: Number,
    renewalRequired: Boolean,
    documents: [String],
    createdAt: Date,
    updatedAt: Date,
  },
  { _id: false },
)

const StudentDocumentSchema = new Schema(
  {
    id: { type: String, required: true },
    type: String,
    name: String,
    url: String,
    uploadedAt: Date,
    uploadedBy: String,
    verified: Boolean,
    verifiedBy: String,
    verifiedAt: Date,
  },
  { _id: false },
)

const FeeInfoSchema = new Schema(
  {
    totalFee: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    feeStructure: [FeeStructureSchema],
    paymentHistory: [PaymentRecordSchema],
    scholarships: [ScholarshipSchema],
  },
  { _id: false },
)

const StudentSchema = new Schema(
  {
    tenantId: { type: String, required: true, index: true },
    studentId: { type: String, required: true, index: true },
    firstName: { type: String, required: true, index: true },
    lastName: { type: String, required: true, index: true },
    email: { type: String, required: true, index: true },
    phone: String,
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ["male", "female", "other"], required: true },
    nationality: String,
    religion: String,
    caste: String,
    category: { type: String, enum: ["general", "obc", "sc", "st", "other"], required: true },
    address: { type: AddressSchema, required: true },
    parentInfo: { type: ParentInfoSchema, required: true },
    academicInfo: { type: AcademicInfoSchema, required: true },
    medicalInfo: { type: MedicalInfoSchema, default: {} },
    transportInfo: { type: TransportInfoSchema, default: {} },
    hostelInfo: { type: HostelInfoSchema, required: true },
    feeInfo: { type: FeeInfoSchema, required: true },
    documents: { type: [StudentDocumentSchema], default: [] },
    customFields: { type: Schema.Types.Mixed, default: {} },
    tags: { type: [String], default: [] },
    avatar: String,
    createdBy: String,
    lastModifiedBy: String,
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } },
)

StudentSchema.index({ firstName: "text", lastName: "text", email: "text", studentId: "text" })

export type StudentDoc = typeof StudentSchema extends infer T ? any : never
export const Student = model("Student", StudentSchema)
