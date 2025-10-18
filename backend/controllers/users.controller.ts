import type { Request, Response } from "express"
import { registerUserSchema } from "../validators/user"
import { StudentAccount, TeacherAccount, ParentAccount, SaasOwnerAccount, SchoolAdminAccount } from "../models/Account"
import { School } from "../models/School"
import { Teacher } from "../models/Teacher"
import { Student } from "../models/Student"
import { Parent } from "../models/Parent"
import { hashPassword } from "../utils/password"
import { nanoid } from "nanoid"
import type { SessionUser } from "../middleware/auth"

function parseTenant(req: Request) {
  return (req.headers["x-tenant-id"] as string) || "default"
}

async function loginExistsInTenant(tenantId: string, loginId: string) {
  // Check SaaS Owner globally
  const saasOwner = await SaasOwnerAccount.findOne({ loginId }).lean().select("_id").exec()
  if (saasOwner) return true
  
  const [t, s, p, sa] = await Promise.all([
    TeacherAccount.findOne({ tenantId, loginId }).lean().select("_id").exec(),
    StudentAccount.findOne({ tenantId, loginId }).lean().select("_id").exec(),
    ParentAccount.findOne({ tenantId, loginId }).lean().select("_id").exec(),
    SchoolAdminAccount.findOne({ tenantId, loginId }).lean().select("_id").exec(),
  ])
  return Boolean(t || s || p || sa)
}

// SaaS Owner creates School Admin accounts
export async function createSchoolAdmin(req: Request, res: Response) {
  const user = (req as any).user as SessionUser
  if (user.role !== "saas_owner") {
    return res.status(403).json({ error: "Only SaaS Owners can create School Admins" })
  }

  const { firstName, lastName, email, phone, password, schoolName, schoolInfo } = req.body
  
  if (!firstName || !lastName || !email || !password || !schoolName) {
    return res.status(400).json({ error: "Missing required fields" })
  }

  const loginId = email.trim().toLowerCase()
  const tenantId = nanoid()
  
  // Check if login already exists globally
  if (await loginExistsInTenant(tenantId, loginId)) {
    return res.status(409).json({ error: "Email already exists" })
  }

  try {
    const passwordHash = await hashPassword(password)
    
    // Create school first
    const school = await School.create({
      tenantId,
      name: schoolName,
      displayName: schoolName,
      address: schoolInfo?.address || {
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: ""
      },
      contactInfo: {
        email: email,
        phone: phone || ""
      },
      subscription: {
        plan: "trial",
        status: "trial",
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days trial
        maxStudents: 100,
        maxTeachers: 10
      },
      createdBy: user.sub
    })
    
    // Create School Admin account
    const adminAccount = await SchoolAdminAccount.create({
      tenantId,
      loginId,
      passwordHash,
      firstName,
      lastName,
      email,
      phone,
      schoolId: school._id.toString(),
      permissions: ["manage_teachers", "manage_students", "manage_parents", "view_reports"],
      isActive: true
    })
    
    return res.status(201).json({
      id: adminAccount._id.toString(),
      role: "school_admin",
      email: loginId,
      tenantId,
      schoolId: school._id.toString(),
      schoolName: school.name
    })
  } catch (error: any) {
    console.error("Error creating school admin:", error)
    return res.status(500).json({ error: "Failed to create school admin" })
  }
}

// School Admin creates Teacher accounts
export async function createTeacher(req: Request, res: Response) {
  const user = (req as any).user as SessionUser
  if (user.role !== "school_admin") {
    return res.status(403).json({ error: "Only School Admins can create Teachers" })
  }

  const { firstName, lastName, email, phone, password, employeeId, department, subjects } = req.body
  
  if (!firstName || !lastName || !email || !password || !employeeId) {
    return res.status(400).json({ error: "Missing required fields" })
  }

  const loginId = email.trim().toLowerCase()
  const tenantId = user.tenantId
  
  if (await loginExistsInTenant(tenantId, loginId)) {
    return res.status(409).json({ error: "Email already exists" })
  }

  try {
    const passwordHash = await hashPassword(password)
    
    // Create Teacher profile first
    const teacher = await Teacher.create({
      tenantId,
      employeeId,
      firstName,
      lastName,
      email,
      phone,
      employmentInfo: {
        department: department || "General",
        subjects: subjects || [],
        joinDate: new Date(),
        status: "active"
      },
      createdBy: user.sub
    })
    
    // Create Teacher account
    const teacherAccount = await TeacherAccount.create({
      tenantId,
      loginId,
      passwordHash,
      teacherId: teacher._id.toString(),
      isActive: true
    })
    
    return res.status(201).json({
      id: teacherAccount._id.toString(),
      role: "teacher",
      email: loginId,
      tenantId,
      teacherId: teacher._id.toString()
    })
  } catch (error: any) {
    console.error("Error creating teacher:", error)
    return res.status(500).json({ error: "Failed to create teacher" })
  }
}

// School Admin creates Parent accounts
export async function createParent(req: Request, res: Response) {
  const user = (req as any).user as SessionUser
  if (user.role !== "school_admin") {
    return res.status(403).json({ error: "Only School Admins can create Parents" })
  }

  const { firstName, lastName, email, phone, password, relationship, studentIds } = req.body
  
  if (!firstName || !lastName || !email || !password || !relationship) {
    return res.status(400).json({ error: "Missing required fields" })
  }

  const loginId = email.trim().toLowerCase()
  const tenantId = user.tenantId
  const parentId = nanoid()
  
  if (await loginExistsInTenant(tenantId, loginId)) {
    return res.status(409).json({ error: "Email already exists" })
  }

  try {
    const passwordHash = await hashPassword(password)
    
    // Create Parent profile first
    const parent = await Parent.create({
      tenantId,
      parentId,
      firstName,
      lastName,
      email,
      phone,
      relationship,
      studentIds: studentIds || [],
      createdBy: user.sub
    })
    
    // Create Parent account
    const parentAccount = await ParentAccount.create({
      tenantId,
      loginId,
      passwordHash,
      parentId: parent._id.toString(),
      studentIds: studentIds || [],
      isActive: true
    })
    
    return res.status(201).json({
      id: parentAccount._id.toString(),
      role: "parent",
      email: loginId,
      tenantId,
      parentId: parent._id.toString()
    })
  } catch (error: any) {
    console.error("Error creating parent:", error)
    return res.status(500).json({ error: "Failed to create parent" })
  }
}

// Backward compatibility - School Admin creates student or teacher accounts
export async function registerUser(req: Request, res: Response) {
  const user = (req as any).user as SessionUser
  const parsed = registerUserSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "Invalid payload" })

  const tenantId = user.tenantId
  const loginId = parsed.data.username.trim().toLowerCase()
  const role = parsed.data.role
  const rawPassword = parsed.data.password

  // Only school_admin can create accounts
  if (user.role !== "school_admin") {
    return res.status(403).json({ error: "Only School Admins can create accounts" })
  }

  // prevent duplicates across all account collections for this tenant
  if (await loginExistsInTenant(tenantId, loginId)) {
    return res.status(409).json({ error: "Username already exists" })
  }

  const passwordHash = rawPassword.startsWith("$2") ? rawPassword : await hashPassword(rawPassword)

  if (role === "teacher") {
    if (!parsed.data.teacherId) return res.status(400).json({ error: "teacherId is required for teacher role" })
    const created = await TeacherAccount.create({
      tenantId,
      loginId,
      passwordHash,
      teacherId: parsed.data.teacherId,
      isActive: true,
    })
    return res.status(201).json({ id: created._id.toString(), role: "teacher", loginId, tenantId })
  }

  if (role === "student") {
    if (!parsed.data.studentId) return res.status(400).json({ error: "studentId is required for student role" })
    const created = await StudentAccount.create({
      tenantId,
      loginId,
      passwordHash,
      studentId: parsed.data.studentId,
      isActive: true,
    })
    return res.status(201).json({ id: created._id.toString(), role: "student", loginId, tenantId })
  }

  return res.status(400).json({ error: "Unsupported role" })
}
