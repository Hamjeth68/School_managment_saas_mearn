import type { Request, Response, Express } from "express"
import { nanoid } from "nanoid"
import bcrypt from "bcryptjs"
import dayjs from "dayjs"
import { Teacher } from "../models/Teacher"
import { AuditLog } from "../models/AuditLog"
import { TeacherAccount } from "../models/Account"
import { getPagination } from "../utils/pagination"

function mapCreateBodyToTeacherDoc(body: any, tenantId: string) {
  return {
    tenantId,
    employeeId: body.employeeId,
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    phone: body.phone,
    dateOfBirth: body.dateOfBirth ? new Date(body.dateOfBirth) : undefined,
    gender: body.gender,
    address: {
      street: body.street,
      city: body.city,
      state: body.state,
      zipCode: body.zipCode,
      country: body.country,
    },
    employmentInfo: {
      department: body.department,
      position: body.position,
      subjects: body.subjects || [],
      joinDate: body.joinDate ? new Date(body.joinDate) : undefined,
      salary: body.salary ?? 0,
      employmentType: body.employmentType || "full-time",
      status: body.status || "active",
      workSchedule: body.workSchedule,
    },
    qualifications: body.highestDegree
      ? [
          {
            degree: body.highestDegree,
            institution: body.institution,
            year: body.graduationYear,
            certifications: body.certifications || [],
          },
        ]
      : [],
    emergencyContact: {
      name: body.emergencyContactName,
      relationship: body.emergencyContactRelation || body.emergencyContactRelationship,
      phone: body.emergencyContactPhone,
      email: body.emergencyContactEmail,
    },
    avatar: body.avatar,
    bio: body.bio,
    specializations: body.specializations || [],
    languages: body.languages || [],
    experience: body.experience ?? 0,
    documents: [],
    createdBy: "system",
    lastModifiedBy: "system",
  }
}

export const TeacherController = {
  // GET /api/teachers
  list: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { search, department, status, position, subject } = req.query
    const { page, limit, skip } = getPagination(req.query)

    const filter: any = { tenantId, isDeleted: false }
    if (department) filter["employmentInfo.department"] = String(department)
    if (position) filter["employmentInfo.position"] = String(position)
    if (status) filter["employmentInfo.status"] = String(status)
    if (subject) filter["employmentInfo.subjects"] = String(subject)
    if (search) {
      const s = String(search)
      filter.$or = [
        { firstName: new RegExp(s, "i") },
        { lastName: new RegExp(s, "i") },
        { email: new RegExp(s, "i") },
        { employeeId: new RegExp(s, "i") },
      ]
    }

    const [teachers, total] = await Promise.all([
      Teacher.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Teacher.countDocuments(filter),
    ])

    res.json({ teachers, total, page, limit })
  },

  // GET /api/teachers/:id
  get: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const doc = await Teacher.findOne({ _id: req.params.id, tenantId, isDeleted: false })
    if (!doc) return res.status(404).json({ error: { message: "Teacher not found" } })
    res.json(doc)
  },

  // POST /api/teachers
  create: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const doc = mapCreateBodyToTeacherDoc(req.body, tenantId)
    const teacher = await Teacher.create(doc)

    // Optional: create a teacher account
    const rawPass = nanoid(10)
    const passwordHash = await bcrypt.hash(rawPass, 10)
    const account = await TeacherAccount.create({
      tenantId,
      teacherId: teacher.employeeId,
      loginId: teacher.email,
      passwordHash,
    })

    await AuditLog.create({
      tenantId,
      entityType: "teacher",
      entityId: String(teacher._id),
      action: "create",
      performedBy: "system",
      changes: null,
    })

    res.status(201).json({
      teacher,
      account: {
        loginId: account.loginId,
        isActive: account.isActive,
        twoFactorEnabled: account.twoFactorEnabled,
        lastLogin: account.lastLogin,
      },
      tempPassword: rawPass, // Do not return plaintext in production flows
    })
  },

  // PUT /api/teachers/:id
  update: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const updated = await Teacher.findOneAndUpdate(
      { _id: req.params.id, tenantId, isDeleted: false },
      { $set: { ...mapCreateBodyToTeacherDoc({ ...req.body }, tenantId), lastModifiedBy: "system" } },
      { new: true },
    )
    if (!updated) return res.status(404).json({ error: { message: "Teacher not found" } })

    await AuditLog.create({
      tenantId,
      entityType: "teacher",
      entityId: String(updated._id),
      action: "update",
      performedBy: "system",
      changes: null,
    })

    res.json(updated)
  },

  // DELETE /api/teachers/:id
  remove: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const updated = await Teacher.findOneAndUpdate(
      { _id: req.params.id, tenantId, isDeleted: false },
      { $set: { isDeleted: true, "employmentInfo.status": "inactive" } },
      { new: true },
    )
    if (!updated) return res.status(404).json({ error: { message: "Teacher not found" } })

    await AuditLog.create({
      tenantId,
      entityType: "teacher",
      entityId: String(updated._id),
      action: "delete",
      performedBy: "system",
      changes: null,
    })

    res.status(204).send()
  },

  // GET /api/teachers/search
  search: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const q = String(req.query.query || "")
    const filter: any = { tenantId, isDeleted: false }
    if (q) filter.$text = { $search: q }
    const results = await Teacher.find(filter).limit(50)
    res.json(results)
  },

  // GET /api/teachers/filter-options
  filterOptions: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const departments = await Teacher.distinct("employmentInfo.department", { tenantId, isDeleted: false })
    const positions = await Teacher.distinct("employmentInfo.position", { tenantId, isDeleted: false })
    const subjects = await Teacher.distinct("employmentInfo.subjects", { tenantId, isDeleted: false })
    res.json({ departments, positions, subjects })
  },

  // Analytics
  analytics: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const teachers = await Teacher.find({ tenantId, isDeleted: false })
    const totalTeachers = teachers.length
    const activeTeachers = teachers.filter((t) => t.employmentInfo.status === "active").length
    const oneMonthAgo = dayjs().subtract(1, "month").toDate()
    const newJoinees = teachers.filter((t) => (t.employmentInfo.joinDate || new Date(0)) > oneMonthAgo).length
    const deptDistribution = teachers.reduce<Record<string, number>>((acc, t) => {
      const d = t.employmentInfo.department || "Unknown"
      acc[d] = (acc[d] || 0) + 1
      return acc
    }, {})
    const experienceAvg =
      teachers.length > 0 ? teachers.reduce((sum, t) => sum + (t.experience || 0), 0) / teachers.length : 0

    res.json({
      totalTeachers,
      activeTeachers,
      newJoinees,
      departmentDistribution: deptDistribution,
      averageExperience: Number(experienceAvg.toFixed(2)),
      performance: { message: "Placeholder" },
      attendance: { message: "Placeholder" },
    })
  },

  // Documents
  uploadDocument: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const teacher = await Teacher.findOne({ tenantId, employeeId: req.params.teacherId, isDeleted: false })
    if (!teacher) return res.status(404).json({ error: { message: "Teacher not found" } })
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
    teacher.documents.push(doc as any)
    await teacher.save()
    res.status(201).json({ url: doc.url })
  },

  verifyDocument: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { teacherId, documentId } = req.params
    const verified = !!req.body?.verified
    const teacher = await Teacher.findOne({ tenantId, employeeId: teacherId, isDeleted: false })
    if (!teacher) return res.status(404).json({ error: { message: "Teacher not found" } })
    const doc = teacher.documents.find((d: any) => d.id === documentId)
    if (!doc) return res.status(404).json({ error: { message: "Document not found" } })
    doc.verified = verified
    doc.verifiedAt = verified ? new Date() : undefined
    await teacher.save()
    res.status(200).json({ message: "Updated" })
  },

  // Bulk + export
  bulkUpdate: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { employeeIds, updates } = req.body as { employeeIds: string[]; updates: Record<string, any> }
    if (!Array.isArray(employeeIds) || employeeIds.length === 0) {
      return res.status(400).json({ error: { message: "employeeIds required" } })
    }
    const result = await Teacher.updateMany(
      { tenantId, employeeId: { $in: employeeIds }, isDeleted: false },
      { $set: { ...updates, lastModifiedBy: "system", updatedAt: new Date() } },
    )
    res.json({ id: nanoid(), type: "update", status: "completed", progress: 100, results: result })
  },

  bulkDelete: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const { employeeIds } = req.body as { employeeIds: string[] }
    if (!Array.isArray(employeeIds) || employeeIds.length === 0) {
      return res.status(400).json({ error: { message: "employeeIds required" } })
    }
    const result = await Teacher.updateMany(
      { tenantId, employeeId: { $in: employeeIds }, isDeleted: false },
      { $set: { isDeleted: true, "employmentInfo.status": "inactive" } },
    )
    res.json({ id: nanoid(), type: "delete", status: "completed", progress: 100, results: result })
  },

  export: async (req: Request, res: Response) => {
    const format = (req.body?.format as string) || "csv"
    const dummyUrl = `https://example.com/exports/teachers.${format}`
    res.json({ downloadUrl: dummyUrl })
  },

  // Accounts management
  generateTeacherAccount: async (req: Request, res: Response) => {
    const tenantId = (req as any).tenantId as string
    const teacher = await Teacher.findOne({ tenantId, employeeId: req.params.teacherId, isDeleted: false })
    if (!teacher) return res.status(404).json({ error: { message: "Teacher not found" } })
    const rawPass = nanoid(10)
    const passwordHash = await bcrypt.hash(rawPass, 10)
    const acct = await TeacherAccount.create({
      tenantId,
      teacherId: teacher.employeeId,
      loginId: teacher.email,
      passwordHash,
    })
    res.status(201).json({
      loginId: acct.loginId,
      isActive: acct.isActive,
      twoFactorEnabled: acct.twoFactorEnabled,
      lastLogin: acct.lastLogin,
      tempPassword: rawPass,
    })
  },

  resetPassword: async (req: Request, res: Response) => {
    const acct = await TeacherAccount.findById(req.params.accountId)
    if (!acct) return res.status(404).json({ error: { message: "Account not found" } })
    const rawPass = nanoid(10)
    acct.passwordHash = await bcrypt.hash(rawPass, 10)
    await acct.save()
    res.status(200).json({ message: "Password reset", tempPassword: rawPass })
  },

  toggleTwoFactor: async (req: Request, res: Response) => {
    const acct = await TeacherAccount.findById(req.params.accountId)
    if (!acct) return res.status(404).json({ error: { message: "Account not found" } })
    const enable = !!req.body?.enable
    acct.twoFactorEnabled = enable
    await acct.save()
    res.status(200).json({ secret: enable ? nanoid(16) : undefined })
  },
}
