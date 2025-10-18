import type { Request, Response } from "express"
import jwt from "jsonwebtoken"
import crypto from "node:crypto"
import { loginSchema, forgotPasswordSchema, validateLoginIdSchema } from "../validators/auth"
import { ENV } from "../config/env"
import { verifyPassword } from "../utils/password"
import { StudentAccount, TeacherAccount, ParentAccount, SaasOwnerAccount, SchoolAdminAccount } from "../models/Account"

type Role = "saas_owner" | "school_admin" | "teacher" | "student" | "parent"

function signSession(payload: object) {
  return jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: "1h" })
}

function parseTenant(req: Request) {
  return (req.headers["x-tenant-id"] as string) || "default"
}

function setSessionCookie(res: Response, token: string) {
  res.cookie("session", token, {
    httpOnly: true,
    secure: ENV.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60, // 1 hour
  })
}

export async function validateLoginId(req: Request, res: Response) {
  const parse = validateLoginIdSchema.safeParse({ loginId: req.query.loginId, tenantId: req.query.tenantId })
  if (!parse.success) return res.status(400).json({ error: "Invalid query" })
  const tenantId = (parse.data.tenantId as string) || parseTenant(req)

  // Check SaaS Owner account (tenant-independent) first
  const saasOwner = await SaasOwnerAccount.findOne({ loginId: parse.data.loginId }).lean().select("_id").exec()
  
  const [t, s, p, sa] = await Promise.all([
    TeacherAccount.findOne({ loginId: parse.data.loginId, tenantId }).lean().select("_id").exec(),
    StudentAccount.findOne({ loginId: parse.data.loginId, tenantId }).lean().select("_id").exec(),
    ParentAccount.findOne({ loginId: parse.data.loginId, tenantId }).lean().select("_id").exec(),
    SchoolAdminAccount.findOne({ loginId: parse.data.loginId, tenantId }).lean().select("_id").exec(),
  ])
  const exists = Boolean(saasOwner || t || s || p || sa)
  // Do not leak which role exists
  return res.json({ exists })
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "Invalid credentials" })

  const { loginId, password } = parsed.data
  const tenantId = parsed.data.tenantId || parseTenant(req)

  // Check SaaS Owner first (tenant-independent)
  const saasOwner = await SaasOwnerAccount.findOne({ loginId }).exec()
  
  const [teacher, student, parent, schoolAdmin] = await Promise.all([
    TeacherAccount.findOne({ loginId, tenantId }).exec(),
    StudentAccount.findOne({ loginId, tenantId }).exec(),
    ParentAccount.findOne({ loginId, tenantId }).exec(),
    SchoolAdminAccount.findOne({ loginId, tenantId }).exec(),
  ])

  const account: any = saasOwner || teacher || student || parent || schoolAdmin
  if (!account) return res.status(401).json({ error: "Invalid username or password" })

  // lockout check
  if (account.lockedUntil && account.lockedUntil > new Date()) {
    return res.status(423).json({ error: "Account temporarily locked. Try again later." })
  }

  const match = await verifyPassword(password, account.passwordHash)
  if (!match) {
    account.loginAttempts = (account.loginAttempts || 0) + 1
    if (account.loginAttempts >= 5) {
      account.lockedUntil = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes
      account.loginAttempts = 0
    }
    await account.save()
    return res.status(401).json({ error: "Invalid username or password" })
  }

  // success: reset counters and update lastLogin
  account.loginAttempts = 0
  account.lockedUntil = undefined
  account.lastLogin = new Date()
  await account.save()

  let role: Role = saasOwner
    ? "saas_owner"
    : schoolAdmin
    ? "school_admin"
    : teacher
    ? "teacher"
    : student
    ? "student"
    : "parent"

  // Build JWT payload with role-specific data
  const payload: any = {
    sub: account._id.toString(),
    role,
    loginId,
    tenantId: saasOwner ? "saas_platform" : tenantId,
  }
  
  // Add permissions and schoolId for specific roles
  if (schoolAdmin) {
    payload.permissions = account.permissions || []
    payload.schoolId = account.schoolId
  } else if (saasOwner) {
    payload.permissions = account.permissions || []
  }
  
  const token = signSession(payload)

  setSessionCookie(res, token)
  return res.json({
    user: {
      id: account._id.toString(),
      role,
      email: loginId,
      tenantId,
    },
    token: token, // Include token in response
  })
}

export async function me(req: Request, res: Response) {
  const token = req.cookies?.session
  if (!token) return res.status(401).json({ error: "Unauthenticated" })
  try {
    const payload = jwt.verify(token, ENV.JWT_SECRET) as any
    return res.json({
      user: { id: payload.sub, role: payload.role, email: payload.loginId, tenantId: payload.tenantId },
      token: token, // Include token in response
    })
  } catch {
    return res.status(401).json({ error: "Unauthenticated" })
  }
}

export async function logout(_req: Request, res: Response) {
  res.cookie("session", "", {
    httpOnly: true,
    secure: ENV.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  })
  return res.json({ ok: true })
}

export async function forgotPassword(req: Request, res: Response) {
  const parsed = forgotPasswordSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "Invalid payload" })
  const { loginId } = parsed.data
  const tenantId = parsed.data.tenantId || parseTenant(req)

  // locate account without leaking existence in response timing
  const account =
    (await SaasOwnerAccount.findOne({ loginId }).exec()) ||
    (await SchoolAdminAccount.findOne({ loginId, tenantId }).exec()) ||
    (await TeacherAccount.findOne({ loginId, tenantId }).exec()) ||
    (await StudentAccount.findOne({ loginId, tenantId }).exec()) ||
    (await ParentAccount.findOne({ loginId, tenantId }).exec())

  if (account) {
    account.passwordResetToken = crypto.randomBytes(24).toString("hex")
    account.passwordResetExpiry = new Date(Date.now() + 1000 * 60 * 60) // 1h
    await account.save()
    // TODO: integrate email service; for now we log server-side
    console.log("[v0] Password reset token created for:", loginId)
  }
  // Always respond success to prevent enumeration
  return res.json({ ok: true })
}
