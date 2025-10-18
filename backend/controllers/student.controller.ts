import type { Request, Response, Express } from "express"
import dayjs from "dayjs"
import { nanoid } from "nanoid"
import bcrypt from "bcryptjs"
import { Student } from "../models/Student.js"
import { StudentAccount, ParentAccount } from "../models/Account.js"
import { AuditLog } from "../models/AuditLog.js"
import { getPagination } from "../utils/pagination.js"
import {
  generateIdCardImage,
  bulkGenerateIdCardsZip,
  type IdCardOptions,
  type SchoolSettings,
} from "../services/id-card.service.js"

function mapCreateBodyToStudentDoc(body: any, tenantId: string) {
  return {
    tenantId,
    studentId: body.studentId || `STU${Date.now()}`,
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    phone: body.phone,
    dateOfBirth: new Date(body.dateOfBirth),
    gender: body.gender,
    nationality: body.nationality,
    religion: body.religion,
    caste: body.caste,
    category: body.category,
    address: {
      street: body.street,
      city: body.city,
      state: body.state,
      zipCode: body.zipCode,
      country: body.country,
    },
    parentInfo: {
      fatherName: body.fatherName,
      fatherOccupation: body.fatherOccupation,
      fatherPhone: body.fatherPhone,
      fatherEmail: body.fatherEmail,
      motherName: body.motherName,
      motherOccupation: body.motherOccupation,
      motherPhone: body.motherPhone,
      motherEmail: body.motherEmail,
      guardianName: body.guardianName,
      guardianRelation: body.guardianRelation,
      guardianPhone: body.guardianPhone,
      guardianEmail: body.guardianEmail,
      annualIncome: body.annualIncome,
    },
    academicInfo: {
      grade: body.grade,
      section: body.section,
      rollNumber: body.rollNumber,
      admissionDate: new Date(body.admissionDate),
      admissionNumber: body.admissionNumber,
      previousSchool: body.previousSchool,
      status: "active",
      academicYear: body.academicYear,
      stream: body.stream,
      subjects: body.subjects || [],
    },
    medicalInfo: {
      bloodGroup: body.bloodGroup,
      allergies: body.allergies || [],
      medications: body.medications || [],
      medicalConditions: body.medicalConditions || [],
      emergencyContact: body.emergencyContact,
      doctorName: body.doctorName,
      doctorPhone: body.doctorPhone,
      insuranceDetails: body.insuranceDetails,
    },
    transportInfo: {
      busRoute: body.busRoute,
      pickupPoint: body.pickupPoint,
      dropPoint: body.dropPoint,
      transportFee: body.transportFee || 0,
    },
    hostelInfo: {
      isHostelite: !!body.isHostelite,
      roomNumber: body.roomNumber,
      hostelBlock: body.hostelBlock,
      hostelFee: body.hostelFee || 0,
    },
    feeInfo: {
      totalFee: body.totalFee,
      paidAmount: 0,
      pendingAmount: body.totalFee,
      feeStructure: [],
      paymentHistory: [],
      scholarships: [],
    },
    documents: [],
    customFields: body.customFields || {},
    tags: body.tags || [],
    avatar: body.avatar,
    createdBy: "system",
    lastModifiedBy: "system",
  }
}

export const StudentController = {
  // GET /api/students
  list: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { search, grade, section, status, tags } = req.query
    const { page, limit, skip } = getPagination(req.query)

    const filter: any = { tenantId, isDeleted: false }
    if (grade) filter["academicInfo.grade"] = String(grade)
    if (section) filter["academicInfo.section"] = String(section)
    if (status) filter["academicInfo.status"] = String(status)
    if (tags) filter["tags"] = { $in: Array.isArray(tags) ? tags : String(tags).split(",") }
    if (search) {
      const s = String(search)
      filter.$or = [
        { firstName: new RegExp(s, "i") },
        { lastName: new RegExp(s, "i") },
        { email: new RegExp(s, "i") },
        { studentId: new RegExp(s, "i") },
      ]
    }

    const [students, total] = await Promise.all([
      Student.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Student.countDocuments(filter),
    ])

    res.json({ students, total, page, limit })
  },

  // GET /api/students/:id
  get: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const student = await Student.findOne({ _id: req.params.id, tenantId, isDeleted: false })
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    res.json(student)
  },

  // POST /api/students
  create: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const doc = mapCreateBodyToStudentDoc(req.body, tenantId)
    const student = await Student.create(doc)

    // Create default accounts
    const rawStudentPass = nanoid(10)
    const rawParentPass = nanoid(10)
    const passwordHashStudent = await bcrypt.hash(rawStudentPass, 10)
    const passwordHashParent = await bcrypt.hash(rawParentPass, 10)

    const studentAccount = await StudentAccount.create({
      tenantId,
      studentId: student.studentId,
      loginId: student.email,
      passwordHash: passwordHashStudent,
    })

    const parentAccount = await ParentAccount.create({
      tenantId,
      parentId: `${student.studentId}-PARENT`,
      studentIds: [student.studentId],
      loginId: student.parentInfo.guardianEmail,
      passwordHash: passwordHashParent,
    })

    await AuditLog.create({
      tenantId,
      entityType: "student",
      entityId: String(student._id),
      action: "create",
      performedBy: "system",
      changes: null,
    })

    res.status(201).json({
      student,
      accounts: {
        student: {
          loginId: studentAccount.loginId,
          isActive: studentAccount.isActive,
          twoFactorEnabled: studentAccount.twoFactorEnabled,
          lastLogin: studentAccount.lastLogin,
        },
        parent: {
          loginId: parentAccount.loginId,
          isActive: parentAccount.isActive,
          twoFactorEnabled: parentAccount.twoFactorEnabled,
          lastLogin: parentAccount.lastLogin,
        },
      },
      // Note: In production never return plaintext passwords; consider sending via secure channel.
      tempPasswords: { student: rawStudentPass, parent: rawParentPass },
    })
  },

  // PUT /api/students/:id
  update: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const student = await Student.findOneAndUpdate(
      { _id: req.params.id, tenantId, isDeleted: false },
      { $set: { ...mapCreateBodyToStudentDoc({ ...req.body }, tenantId), lastModifiedBy: "system" } },
      { new: true },
    )
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    await AuditLog.create({
      tenantId,
      entityType: "student",
      entityId: String(student._id),
      action: "update",
      performedBy: "system",
      changes: null,
    })
    res.json(student)
  },

  // DELETE /api/students/:id
  remove: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const student = await Student.findOneAndUpdate(
      { _id: req.params.id, tenantId, isDeleted: false },
      { $set: { isDeleted: true, "academicInfo.status": "inactive" } },
      { new: true },
    )
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    await AuditLog.create({
      tenantId,
      entityType: "student",
      entityId: String(student._id),
      action: "delete",
      performedBy: "system",
      changes: null,
    })
    res.status(204).send()
  },

  // GET /api/students/search
  search: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const q = String(req.query.query || "")
    const filter: any = { tenantId, isDeleted: false }
    if (q) {
      filter.$text = { $search: q }
    }
    const results = await Student.find(filter).limit(50)
    res.json(results)
  },

  // POST /api/students/bulk/update
  bulkUpdate: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { studentIds, updates } = req.body as { studentIds: string[]; updates: Record<string, any> }
    if (!Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({ error: { message: "studentIds required" } })
    }
    const result = await Student.updateMany(
      { tenantId, studentId: { $in: studentIds }, isDeleted: false },
      { $set: { ...updates, lastModifiedBy: "system", updatedAt: new Date() } },
    )
    res.json({ id: nanoid(), type: "update", status: "completed", progress: 100, results: result })
  },

  // POST /api/students/bulk/delete
  bulkDelete: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { studentIds } = req.body as { studentIds: string[] }
    if (!Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({ error: { message: "studentIds required" } })
    }
    const result = await Student.updateMany(
      { tenantId, studentId: { $in: studentIds }, isDeleted: false },
      { $set: { isDeleted: true, "academicInfo.status": "inactive" } },
    )
    res.json({ id: nanoid(), type: "delete", status: "completed", progress: 100, results: result })
  },

  // POST /api/students/export
  export: async (req: Request, res: Response) => {
    const format = (req.body?.format as string) || "csv"
    // In production: stream file generation and provide signed URL
    const dummyUrl = `https://example.com/exports/students.${format}`
    res.json({ downloadUrl: dummyUrl })
  },

  // GET /api/students/filter-options
  filterOptions: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const grades = await Student.distinct("academicInfo.grade", { tenantId, isDeleted: false })
    const sections = await Student.distinct("academicInfo.section", { tenantId, isDeleted: false })
    const tags = await Student.distinct("tags", { tenantId, isDeleted: false })
    const academicYears = await Student.distinct("academicInfo.academicYear", { tenantId, isDeleted: false })
    res.json({ grades, sections, tags, academicYears })
  },

  // Accounts

  // POST /api/students/:studentId/account
  generateStudentAccount: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const student = await Student.findOne({ tenantId, studentId: req.params.studentId, isDeleted: false })
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    const rawPass = nanoid(10)
    const passwordHash = await bcrypt.hash(rawPass, 10)
    const acct = await StudentAccount.create({
      tenantId,
      studentId: student.studentId,
      loginId: student.email,
      passwordHash,
    })
    res.status(201).json({
      loginId: acct.loginId,
      isActive: acct.isActive,
      twoFactorEnabled: acct.twoFactorEnabled,
      lastLogin: acct.lastLogin,
    })
  },

  // POST /api/students/:studentId/parent-account
  generateParentAccount: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const student = await Student.findOne({ tenantId, studentId: req.params.studentId, isDeleted: false })
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    const rawPass = nanoid(10)
    const passwordHash = await bcrypt.hash(rawPass, 10)
    const parentEmail = req.body?.parentEmail || student.parentInfo.guardianEmail
    const acct = await ParentAccount.create({
      tenantId,
      parentId: `${student.studentId}-PARENT`,
      studentIds: [student.studentId],
      loginId: parentEmail,
      passwordHash,
    })
    res.status(201).json({
      loginId: acct.loginId,
      isActive: acct.isActive,
      twoFactorEnabled: acct.twoFactorEnabled,
      lastLogin: acct.lastLogin,
    })
  },

  // POST /api/students/accounts/:accountType/:accountId/reset-password
  resetPassword: async (req: Request, res: Response) => {
    const { accountType, accountId } = req.params
    const Model = accountType === "student" ? StudentAccount : ParentAccount
    const acct = await Model.findById(accountId)
    if (!acct) return res.status(404).json({ error: { message: "Account not found" } })
    const rawPass = nanoid(10)
    acct.passwordHash = await bcrypt.hash(rawPass, 10)
    await acct.save()
    res.status(200).json({ message: "Password reset", tempPassword: rawPass })
  },

  // PUT /api/students/accounts/:accountType/:accountId/2fa
  toggleTwoFactor: async (req: Request, res: Response) => {
    const { accountType, accountId } = req.params
    const enable = !!req.body?.enable
    const Model = accountType === "student" ? StudentAccount : ParentAccount
    const acct = await Model.findById(accountId)
    if (!acct) return res.status(404).json({ error: { message: "Account not found" } })
    acct.twoFactorEnabled = enable
    await acct.save()
    res.status(200).json({ secret: enable ? nanoid(16) : undefined })
  },

  // Analytics

  // GET /api/students/analytics
  analytics: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const students = await Student.find({ tenantId, isDeleted: false })
    const totalStudents = students.length
    const activeStudents = students.filter((s) => s.academicInfo.status === "active").length
    const oneMonthAgo = dayjs().subtract(1, "month").toDate()
    const newAdmissions = students.filter((s) => s.academicInfo.admissionDate > oneMonthAgo).length
    const graduatedStudents = students.filter((s) => s.academicInfo.status === "graduated").length
    const gradeDistribution = students.reduce<Record<string, number>>((acc, s) => {
      const g = s.academicInfo.grade
      acc[g] = (acc[g] || 0) + 1
      return acc
    }, {})
    const feeTotals = students.reduce(
      (acc, s) => {
        acc.total += s.feeInfo.totalFee
        acc.collected += s.feeInfo.paidAmount
        acc.pending += s.feeInfo.pendingAmount
        return acc
      },
      { total: 0, collected: 0, pending: 0 },
    )

    res.json({
      totalStudents,
      activeStudents,
      newAdmissions,
      graduatedStudents,
      averageAttendance: 85.5, // Placeholder
      feeCollection: {
        total: feeTotals.total,
        collected: feeTotals.collected,
        pending: feeTotals.pending,
        overdue: students.filter((s) => s.feeInfo.pendingAmount > 0).length,
      },
      gradeDistribution,
      performanceMetrics: {
        topPerformers: students.slice(0, 5),
        atRiskStudents: students.slice(0, 3),
        chronicAbsentees: students.slice(0, 2),
      },
    })
  },

  // GET /api/students/analytics/attendance
  attendanceAnalytics: async (_req: Request, res: Response) => {
    res.json({ message: "Attendance analytics placeholder" })
  },

  // GET /api/students/analytics/performance
  performanceAnalytics: async (_req: Request, res: Response) => {
    res.json({ message: "Performance analytics placeholder" })
  },

  // GET /api/students/analytics/fees
  feeAnalytics: async (_req: Request, res: Response) => {
    res.json({ message: "Fee analytics placeholder" })
  },

  // Audit logs
  auditLogs: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { page, limit, skip } = getPagination(req.query)
    const entityId = req.query.entityId as string | undefined
    const entityType = req.query.entityType as string | undefined
    const filter: any = { tenantId }
    if (entityId) filter.entityId = entityId
    if (entityType) filter.entityType = entityType
    const [logs, total] = await Promise.all([
      AuditLog.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      AuditLog.countDocuments(filter),
    ])
    res.json({ logs, total, page, limit })
  },

  // Documents

  // POST /api/students/:studentId/documents
  uploadDocument: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const student = await Student.findOne({ tenantId, studentId: req.params.studentId, isDeleted: false })
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    const file = (req as any).file as Express.Multer.File | undefined
    const type = (req.body?.type as string) || "other"
    const doc = {
      id: nanoid(),
      type,
      name: file?.originalname || "document",
      url: file ? `/uploads/${file.filename}` : "https://example.com/file",
      uploadedAt: new Date(),
      uploadedBy: "system",
      verified: false,
    }
    student.documents.push(doc as any)
    await student.save()
    res.status(201).json({ url: doc.url })
  },

  // PUT /api/students/:studentId/documents/:documentId/verify
  verifyDocument: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { studentId, documentId } = req.params
    const verified = !!req.body?.verified
    const student = await Student.findOne({ tenantId, studentId, isDeleted: false })
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })
    const doc = student.documents.find((d: any) => d.id === documentId)
    if (!doc) return res.status(404).json({ error: { message: "Document not found" } })
    doc.verified = verified
    doc.verifiedAt = verified ? new Date() : undefined
    await student.save()
    res.status(200).json({ message: "Updated" })
  },

  // Notifications (stub)
  sendNotification: async (_req: Request, res: Response) => {
    res.status(200).json({ message: "Notifications queued (stub)" })
  },

  // ID Card Generation

  // POST /api/students/:studentId/id-card
  generateIdCard: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { studentId } = req.params
    const student = await Student.findOne({ tenantId, studentId, isDeleted: false })
    if (!student) return res.status(404).json({ error: { message: "Student not found" } })

    const body = (req.body || {}) as Partial<IdCardOptions & SchoolSettings>
    const options: IdCardOptions = {
      layout: (body.layout as any) || "horizontal",
      dpi: body.dpi || 300,
      includeQR: body.includeQR !== false,
      validUntil: body.validUntil,
    }
    const settings: SchoolSettings = {
      schoolName: body.schoolName || "EduManage High School",
      schoolLogoUrl: body.schoolLogoUrl,
      primaryColorHex: (body as any).primaryColorHex || "#1e88e5",
    }

    const { urlPath, filename } = await generateIdCardImage(student.toObject(), settings, options)

    // Save to student's documents
    const doc = {
      id: nanoid(),
      type: "id-card",
      name: filename,
      url: urlPath,
      uploadedAt: new Date(),
      uploadedBy: "system",
      verified: true,
    } as any
    student.documents.push(doc)
    await student.save()

    res.status(201).json({ url: urlPath, documentId: doc.id })
  },

  // POST /api/students/id-cards/bulk
  bulkGenerateIdCards: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { grade, section, status } = req.body || {}
    const filter: any = { tenantId, isDeleted: false }
    if (grade) filter["academicInfo.grade"] = String(grade)
    if (section) filter["academicInfo.section"] = String(section)
    if (status) filter["academicInfo.status"] = String(status)

    const students = await Student.find(filter)
    if (students.length === 0)
      return res.status(200).json({ message: "No students found for the given filter", count: 0 })

    const body = (req.body || {}) as Partial<IdCardOptions & SchoolSettings>
    const options: IdCardOptions = {
      layout: (body.layout as any) || "horizontal",
      dpi: body.dpi || 300,
      includeQR: body.includeQR !== false,
      validUntil: body.validUntil,
    }
    const settings: SchoolSettings = {
      schoolName: body.schoolName || "EduManage High School",
      schoolLogoUrl: body.schoolLogoUrl,
      primaryColorHex: (body as any).primaryColorHex || "#1e88e5",
    }

    const { generated, zipUrl } = await bulkGenerateIdCardsZip(
      students.map((s) => s.toObject()),
      settings,
      options,
    )

    // Persist a document entry per student
    const docsByStudent = new Map<string, { id: string; name: string; url: string }>()
    for (const g of generated) {
      const docId = nanoid()
      docsByStudent.set(g.studentId, { id: docId, name: g.name, url: g.url })
    }

    // Update each student document list
    await Promise.all(
      students.map(async (s) => {
        const ref = docsByStudent.get(s.studentId || String(s._id))
        if (ref) {
          ;(s as any).documents.push({
            id: ref.id,
            type: "id-card",
            name: ref.name,
            url: ref.url,
            uploadedAt: new Date(),
            uploadedBy: "system",
            verified: true,
          })
          await s.save()
        }
      }),
    )

    res.status(201).json({
      message: "ID cards generated",
      count: students.length,
      zipUrl,
      items: generated.map((g) => ({ studentId: g.studentId, url: g.url })),
    })
  },
}
