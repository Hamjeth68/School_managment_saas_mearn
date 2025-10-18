export interface Student {
  id: string
  studentId: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  dateOfBirth: Date
  gender: "male" | "female" | "other"
  nationality: string
  religion?: string
  caste?: string
  category: "general" | "obc" | "sc" | "st" | "other"
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  parentInfo: {
    fatherName: string
    fatherOccupation?: string
    fatherPhone?: string
    fatherEmail?: string
    motherName: string
    motherOccupation?: string
    motherPhone?: string
    motherEmail?: string
    guardianName?: string
    guardianRelation?: string
    guardianPhone: string
    guardianEmail: string
    annualIncome?: number
  }
  academicInfo: {
    grade: string
    section: string
    rollNumber: string
    admissionDate: Date
    admissionNumber: string
    previousSchool?: string
    status: "active" | "inactive" | "graduated" | "transferred" | "suspended"
    academicYear: string
    stream?: string
    subjects?: string[]
  }
  medicalInfo?: {
    bloodGroup?: string
    allergies?: string[]
    medications?: string[]
    medicalConditions?: string[]
    emergencyContact?: string
    doctorName?: string
    doctorPhone?: string
    insuranceDetails?: string
  }
  transportInfo?: {
    busRoute?: string
    pickupPoint?: string
    dropPoint?: string
    transportFee?: number
  }
  hostelInfo?: {
    isHostelite: boolean
    roomNumber?: string
    hostelBlock?: string
    hostelFee?: number
  }
  feeInfo: {
    totalFee: number
    paidAmount: number
    pendingAmount: number
    feeStructure: FeeStructure[]
    paymentHistory: PaymentRecord[]
    scholarships?: Scholarship[]
  }
  documents: StudentDocument[]
  customFields?: Record<string, any>
  tags?: string[]
  avatar?: string
  tenantId: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
  lastModifiedBy: string
}

export interface FeeStructure {
  id: string
  category: string
  amount: number
  dueDate: Date
  isOptional: boolean
  description?: string
  academicYear: string
  grade?: string
  isRecurring: boolean
  frequency?: "monthly" | "quarterly" | "semester" | "annual"
  lateFeeAmount?: number
  lateFeeGracePeriod?: number // days
  discountEligible: boolean
  taxApplicable: boolean
  taxPercentage?: number
  createdAt: Date
  updatedAt: Date
  createdBy: string
  isActive: boolean
}

export interface PaymentRecord {
  id: string
  studentId: string
  feeStructureId: string
  amount: number
  paymentDate: Date
  paymentMethod: "cash" | "card" | "bank_transfer" | "online" | "cheque" | "upi" | "wallet"
  transactionId?: string
  receiptNumber: string
  description: string
  status: "pending" | "completed" | "failed" | "refunded" | "cancelled"
  paidBy: string // parent/guardian name
  collectedBy: string // staff member who collected
  bankDetails?: {
    bankName?: string
    accountNumber?: string
    ifscCode?: string
    chequeNumber?: string
    chequeBankName?: string
  }
  lateFeeApplied?: number
  discountApplied?: number
  taxAmount?: number
  netAmount: number
  remarks?: string
  attachments?: string[] // receipt images, documents
  createdAt: Date
  updatedAt: Date
  verifiedBy?: string
  verifiedAt?: Date
}

export interface Scholarship {
  id: string
  name: string
  amount: number
  percentage?: number
  validFrom: Date
  validTo: Date
  criteria: string
  studentId: string
  approvedBy: string
  approvedAt: Date
  status: "active" | "expired" | "revoked" | "pending"
  applicableCategories: string[]
  maxBeneficiaries?: number
  currentBeneficiaries: number
  renewalRequired: boolean
  documents: string[]
  createdAt: Date
  updatedAt: Date
}

// New interfaces for comprehensive fee management

export interface FeeTemplate {
  id: string
  name: string
  description: string
  academicYear: string
  applicableGrades: string[]
  applicableStreams?: string[]
  feeComponents: FeeComponent[]
  totalAmount: number
  isActive: boolean
  autoGenerate: boolean
  generationRules: FeeGenerationRule[]
  createdAt: Date
  updatedAt: Date
  createdBy: string
}

export interface FeeComponent {
  id: string
  name: string
  category: "tuition" | "transport" | "hostel" | "library" | "lab" | "sports" | "exam" | "development" | "other"
  amount: number
  isOptional: boolean
  description?: string
  taxApplicable: boolean
  taxPercentage?: number
  discountEligible: boolean
  lateFeeApplicable: boolean
  dueDate: Date
  frequency: "one_time" | "monthly" | "quarterly" | "semester" | "annual"
}

export interface FeeGenerationRule {
  id: string
  condition: string // JSON string for complex conditions
  action: "apply_discount" | "add_component" | "modify_amount" | "set_due_date"
  value: any
  priority: number
}

export interface StudentFeeAccount {
  id: string
  studentId: string
  academicYear: string
  totalFeeAssigned: number
  totalFeePaid: number
  totalPendingAmount: number
  totalOverdueAmount: number
  feeStructures: FeeStructure[]
  paymentHistory: PaymentRecord[]
  scholarships: Scholarship[]
  discounts: FeeDiscount[]
  lateFees: LateFee[]
  status: "current" | "overdue" | "paid" | "waived"
  lastPaymentDate?: Date
  nextDueDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface FeeDiscount {
  id: string
  studentId: string
  type: "percentage" | "fixed_amount"
  value: number
  reason: string
  applicableComponents: string[]
  validFrom: Date
  validTo: Date
  approvedBy: string
  approvedAt: Date
  status: "active" | "expired" | "revoked"
  maxUsage?: number
  currentUsage: number
  createdAt: Date
}

export interface LateFee {
  id: string
  studentId: string
  feeStructureId: string
  originalAmount: number
  lateFeeAmount: number
  daysOverdue: number
  appliedDate: Date
  waived: boolean
  waivedBy?: string
  waivedReason?: string
  waivedAt?: Date
  createdAt: Date
}

export interface FeeCollection {
  id: string
  collectionDate: Date
  collectedBy: string
  totalAmount: number
  paymentRecords: string[] // payment record IDs
  bankDeposit?: {
    bankName: string
    accountNumber: string
    depositSlipNumber: string
    depositDate: Date
    depositAmount: number
  }
  cashAmount: number
  chequeAmount: number
  onlineAmount: number
  status: "pending" | "deposited" | "reconciled"
  remarks?: string
  createdAt: Date
  updatedAt: Date
}

export interface FeeReport {
  id: string
  reportType: "collection" | "outstanding" | "defaulters" | "analysis" | "reconciliation"
  parameters: Record<string, any>
  generatedBy: string
  generatedAt: Date
  data: any
  format: "pdf" | "excel" | "csv"
  filePath?: string
  scheduledReport?: boolean
  emailSent?: boolean
  recipients?: string[]
}

export interface StudentDocument {
  id: string
  type: "birth_certificate" | "transfer_certificate" | "marksheet" | "photo" | "id_proof" | "address_proof" | "medical_certificate" | "other"
  name: string
  url: string
  uploadedAt: Date
  uploadedBy: string
  verified: boolean
  verifiedBy?: string
  verifiedAt?: Date
}

export interface StudentAccount {
  studentId: string
  loginId: string
  password: string
  isActive: boolean
  lastLogin?: Date
  loginAttempts: number
  lockedUntil?: Date
  passwordResetToken?: string
  passwordResetExpiry?: Date
  twoFactorEnabled: boolean
  twoFactorSecret?: string
}

export interface ParentAccount {
  parentId: string
  studentIds: string[]
  loginId: string
  password: string
  isActive: boolean
  lastLogin?: Date
  loginAttempts: number
  lockedUntil?: Date
  passwordResetToken?: string
  passwordResetExpiry?: Date
  twoFactorEnabled: boolean
  twoFactorSecret?: string
}

export interface AuditLog {
  id: string
  entityType: "student" | "parent" | "account"
  entityId: string
  action: "create" | "update" | "delete" | "login" | "logout" | "password_reset"
  changes?: Record<string, { old: any; new: any }>
  performedBy: string
  performedAt: Date
  ipAddress?: string
  userAgent?: string
  reason?: string
}

export type ReportFrequency = "daily" | "weekly" | "monthly" | "quarterly"

export interface ReportTemplate {
  id: string
  name: string
  description: string
  type: "student_list" | "attendance" | "performance" | "fees" | "analytics"
  fields: string[]
  filters: Record<string, any>
  format: "pdf" | "excel" | "csv"
  createdAt: Date
  updatedAt: Date
}

export interface ScheduledReport {
  id: string
  name: string
  description: string
  templateId: string
  frequency: ReportFrequency
  schedule: {
    dayOfWeek?: number
    dayOfMonth?: number
    hour: number
    minute: number
  }
  recipients: string[]
  filters: Record<string, any>
  isActive: boolean
  lastRun?: Date
  nextRun?: Date
  createdAt: Date
  updatedAt: Date
}

export interface StudentFormData {
  studentId?: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  nationality: string
  religion?: string
  caste?: string
  category: "general" | "obc" | "sc" | "st" | "other"
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  fatherName: string
  fatherOccupation?: string
  fatherPhone?: string
  fatherEmail?: string
  motherName: string
  motherOccupation?: string
  motherPhone?: string
  motherEmail?: string
  guardianName?: string
  guardianRelation?: string
  guardianPhone: string
  guardianEmail: string
  annualIncome?: number
  grade: string
  section: string
  rollNumber: string
  admissionDate: string
  admissionNumber: string
  previousSchool?: string
  academicYear: string
  stream?: string
  subjects?: string[]
  bloodGroup?: string
  allergies?: string[]
  medications?: string[]
  medicalConditions?: string[]
  emergencyContact?: string
  doctorName?: string
  doctorPhone?: string
  insuranceDetails?: string
  busRoute?: string
  pickupPoint?: string
  dropPoint?: string
  transportFee?: number
  isHostelite: boolean
  roomNumber?: string
  hostelBlock?: string
  hostelFee?: number
  totalFee: number
  customFields?: Record<string, any>
  tags?: string[]
  avatar?: string
}

export interface StudentFilters {
  search?: string
  grade?: string
  section?: string
  status?: string
  feeStatus?: "paid" | "pending" | "overdue"
  attendanceThreshold?: number
  tags?: string[]
  dateRange?: {
    from?: Date
    to?: Date
  }
}

export interface StudentAnalytics {
  totalStudents: number
  activeStudents: number
  newAdmissions: number
  graduatedStudents: number
  averageAttendance: number
  feeCollection: {
    total: number
    collected: number
    pending: number
    overdue: number
  }
  gradeDistribution: Record<string, number>
  performanceMetrics: {
    topPerformers: Student[]
    atRiskStudents: Student[]
    chronicAbsentees: Student[]
  }
}

export interface NotificationTemplate {
  id: string
  type: "sms" | "email" | "push"
  template: string
  variables: string[]
}

export interface BulkOperation {
  id: string
  type: "update" | "delete" | "export" | "notify"
  studentIds: string[]
  status: "pending" | "processing" | "completed" | "failed"
  progress: number
  results?: any
  createdAt: Date
  completedAt?: Date
}
