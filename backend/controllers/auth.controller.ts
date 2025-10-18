import type { Request, Response } from "express"
import jwt from "jsonwebtoken"
import { SaasOwnerAccount, SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount } from "../models/Account.js"
import { School } from "../models/School.js"
import { hashPassword, verifyPassword } from "../utils/password.js"
import { ENV } from "../config/env.js"
import type { SessionUser } from "../middleware/auth.js"
import { ActivityLog } from "../models/Analytics.js"
import crypto from "crypto"
import dayjs from "dayjs"

// Helper function to generate JWT token
function generateToken(user: any, role: string, tenantId: string, schoolId?: string): string {
  const payload: SessionUser = {
    sub: user._id.toString(),
    role: role as SessionUser["role"],
    loginId: user.loginId,
    tenantId,
    ...(schoolId && { schoolId }),
    permissions: user.permissions || []
  }
  
  return jwt.sign(payload, ENV.JWT_SECRET, { 
    expiresIn: "24h",
    issuer: "school-management-saas",
    audience: "school-users"
  })
}

// Helper function to find user across all account types
async function findUserByLoginId(loginId: string) {
  const collections = [
    { model: SaasOwnerAccount, role: "saas_owner" },
    { model: SchoolAdminAccount, role: "school_admin" },
    { model: TeacherAccount, role: "teacher" },
    { model: StudentAccount, role: "student" },
    { model: ParentAccount, role: "parent" }
  ]

  for (const { model, role } of collections) {
    const user = await model.findOne({ 
      loginId: loginId.toLowerCase(),
      isActive: true 
    })
    if (user) {
      return { user, role }
    }
  }
  
  return null
}

// Login endpoint
export async function login(req: Request, res: Response) {
  try {
    const { loginId, password, tenantId } = req.body

    if (!loginId || !password) {
      return res.status(400).json({ error: "Login ID and password are required" })
    }

    // Find user across all account types
    const userResult = await findUserByLoginId(loginId)
    if (!userResult) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const { user, role } = userResult

    // For non-SaaS owners, validate tenant
    if (role !== "saas_owner") {
      if (!tenantId) {
        return res.status(400).json({ error: "Tenant ID is required" })
      }
      
      if (user.tenantId !== tenantId) {
        return res.status(401).json({ error: "Invalid tenant" })
      }
    }

    // Check if account is locked
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      const lockTimeRemaining = Math.ceil((user.lockedUntil.getTime() - Date.now()) / (1000 * 60))
      return res.status(423).json({ 
        error: "Account is locked", 
        lockTimeRemaining: `${lockTimeRemaining} minutes`
      })
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.passwordHash)
    
    if (!isValidPassword) {
      // Increment login attempts
      const attempts = (user.loginAttempts || 0) + 1
      const updateData: any = { loginAttempts: attempts }
      
      // Lock account after 5 failed attempts for 30 minutes
      if (attempts >= 5) {
        updateData.lockedUntil = new Date(Date.now() + 30 * 60 * 1000) // 30 minutes
      }
      
      // Find the correct model based on role
      let model: any
      switch (role) {
        case "saas_owner":
          model = SaasOwnerAccount
          break
        case "school_admin":
          model = SchoolAdminAccount
          break
        case "teacher":
          model = TeacherAccount
          break
        case "student":
          model = StudentAccount
          break
        case "parent":
          model = ParentAccount
          break
      }
      
      await model.findByIdAndUpdate(user._id, updateData)
      
      return res.status(401).json({ 
        error: "Invalid credentials",
        attemptsRemaining: Math.max(5 - attempts, 0)
      })
    }

    // Reset login attempts on successful login
    // Find the correct model based on role
    let model: any
    switch (role) {
      case "saas_owner":
        model = SaasOwnerAccount
        break
      case "school_admin":
        model = SchoolAdminAccount
        break
      case "teacher":
        model = TeacherAccount
        break
      case "student":
        model = StudentAccount
        break
      case "parent":
        model = ParentAccount
        break
    }
    
    await model.findByIdAndUpdate(user._id, {
      loginAttempts: 0,
      lockedUntil: undefined,
      lastLogin: new Date()
    })

    // Get school information for school users
    let school = null
    let effectiveTenantId = user.tenantId
    
    if (role === "school_admin") {
      school = await School.findOne({ tenantId: user.tenantId })
      if (!school || !school.isActive) {
        return res.status(403).json({ error: "School is not active" })
      }
    }

    // For SaaS owners, use platform tenant
    if (role === "saas_owner") {
      effectiveTenantId = "saas_platform"
    }

    // Generate JWT token
    const token = generateToken(user, role, effectiveTenantId, school?._id.toString())

    // Log successful login
    await ActivityLog.create({
      tenantId: effectiveTenantId,
      userId: user._id.toString(),
      userRole: role,
      action: "user_login",
      method: "POST",
      endpoint: "/api/auth/login",
      userAgent: req.get("User-Agent"),
      ipAddress: req.ip || req.connection.remoteAddress,
      statusCode: 200
    })

    // Set JWT as HTTP-only cookie
    res.cookie("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      domain: process.env.NODE_ENV === "production" ? undefined : undefined // Allow cross-origin in dev
    })

    res.json({
      message: "Login successful",
      user: {
        id: user._id.toString(),
        loginId: user.loginId,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role,
        tenantId: effectiveTenantId,
        permissions: user.permissions || [],
        ...(school && { 
          school: {
            id: school._id.toString(),
            name: school.displayName,
            tenantId: school.tenantId
          }
        })
      },
      expiresAt: dayjs().add(24, "hour").toISOString()
    })

  } catch (error: any) {
    console.error("Login error:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      body: req.body
    })
    res.status(500).json({ 
      error: "Login failed",
      ...(process.env.NODE_ENV !== 'production' && { details: error.message })
    })
  }
}

// Logout endpoint
export async function logout(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser

    if (user) {
      // Log logout activity
      await ActivityLog.create({
        tenantId: user.tenantId,
        userId: user.sub,
        userRole: user.role,
        action: "user_logout",
        method: "POST",
        endpoint: "/api/auth/logout",
        userAgent: req.get("User-Agent"),
        ipAddress: req.ip || req.connection.remoteAddress,
        statusCode: 200
      })
    }

    // Clear session cookie
    res.clearCookie("session")
    res.json({ message: "Logout successful" })

  } catch (error: any) {
    console.error("Logout error:", error)
    res.status(500).json({ error: "Logout failed" })
  }
}

// Get current user
export async function getCurrentUser(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser

    if (!user) {
      return res.status(401).json({ error: "Not authenticated" })
    }

    // Get fresh user data
    let userModel: any
    switch (user.role) {
      case "saas_owner":
        userModel = SaasOwnerAccount
        break
      case "school_admin":
        userModel = SchoolAdminAccount
        break
      case "teacher":
        userModel = TeacherAccount
        break
      case "student":
        userModel = StudentAccount
        break
      case "parent":
        userModel = ParentAccount
        break
      default:
        return res.status(400).json({ error: "Invalid user role" })
    }

    const userData = await userModel.findById(user.sub).select("-passwordHash -passwordResetToken")
    if (!userData) {
      return res.status(404).json({ error: "User not found" })
    }

    // Get school information if applicable
    let school = null
    if (user.role !== "saas_owner" && user.tenantId !== "saas_platform") {
      school = await School.findOne({ tenantId: user.tenantId }).select("displayName tenantId")
    }

    res.json({
      user: {
        id: userData._id.toString(),
        loginId: userData.loginId,
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        role: user.role,
        tenantId: user.tenantId,
        permissions: userData.permissions || [],
        isActive: userData.isActive,
        lastLogin: userData.lastLogin,
        twoFactorEnabled: userData.twoFactorEnabled || false,
        ...(school && { 
          school: {
            name: school.displayName,
            tenantId: school.tenantId
          }
        })
      }
    })

  } catch (error: any) {
    console.error("Get current user error:", error)
    res.status(500).json({ error: "Failed to get user information" })
  }
}

// Change password
export async function changePassword(req: Request, res: Response) {
  try {
    const { currentPassword, newPassword } = req.body
    const user = (req as any).user as SessionUser

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current password and new password are required" })
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ error: "New password must be at least 8 characters long" })
    }

    // Get appropriate user model
    let userModel: any
    switch (user.role) {
      case "saas_owner":
        userModel = SaasOwnerAccount
        break
      case "school_admin":
        userModel = SchoolAdminAccount
        break
      case "teacher":
        userModel = TeacherAccount
        break
      case "student":
        userModel = StudentAccount
        break
      case "parent":
        userModel = ParentAccount
        break
    }

    const userData = await userModel.findById(user.sub)
    if (!userData) {
      return res.status(404).json({ error: "User not found" })
    }

    // Verify current password
    const isValidPassword = await verifyPassword(currentPassword, userData.passwordHash)
    if (!isValidPassword) {
      return res.status(401).json({ error: "Current password is incorrect" })
    }

    // Hash new password and update
    const newPasswordHash = await hashPassword(newPassword)
    await userModel.findByIdAndUpdate(user.sub, {
      passwordHash: newPasswordHash,
      passwordResetToken: undefined,
      passwordResetExpiry: undefined
    })

    // Log password change
    await ActivityLog.create({
      tenantId: user.tenantId,
      userId: user.sub,
      userRole: user.role,
      action: "password_changed",
      method: "POST",
      endpoint: "/api/auth/change-password",
      statusCode: 200
    })

    res.json({ message: "Password changed successfully" })

  } catch (error: any) {
    console.error("Change password error:", error)
    res.status(500).json({ error: "Failed to change password" })
  }
}

// Request password reset
export async function requestPasswordReset(req: Request, res: Response) {
  try {
    const { loginId, email, tenantId } = req.body

    if (!loginId && !email) {
      return res.status(400).json({ error: "Login ID or email is required" })
    }

    // Find user
    const userResult = await findUserByLoginId(loginId || email)
    if (!userResult) {
      // Don't reveal if user exists or not
      return res.json({ message: "If the account exists, a password reset email will be sent" })
    }

    const { user, role } = userResult

    // For non-SaaS owners, validate tenant
    if (role !== "saas_owner") {
      if (!tenantId || user.tenantId !== tenantId) {
        return res.json({ message: "If the account exists, a password reset email will be sent" })
      }
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex")
    const resetExpiry = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

    // Update user with reset token
    // Find the correct model based on role
    let model: any
    switch (role) {
      case "saas_owner":
        model = SaasOwnerAccount
        break
      case "school_admin":
        model = SchoolAdminAccount
        break
      case "teacher":
        model = TeacherAccount
        break
      case "student":
        model = StudentAccount
        break
      case "parent":
        model = ParentAccount
        break
    }
    
    await model.findByIdAndUpdate(user._id, {
      passwordResetToken: resetToken,
      passwordResetExpiry: resetExpiry
    })

    // In a real application, send email here
    // For demo purposes, we'll just log it
    console.log(`Password reset requested for ${user.loginId}, token: ${resetToken}`)

    // Log password reset request
    await ActivityLog.create({
      tenantId: user.tenantId,
      userId: user._id.toString(),
      userRole: role,
      action: "password_reset_requested",
      method: "POST",
      endpoint: "/api/auth/request-password-reset",
      statusCode: 200
    })

    res.json({ 
      message: "If the account exists, a password reset email will be sent",
      // For demo purposes only - remove in production
      resetToken: process.env.NODE_ENV !== "production" ? resetToken : undefined
    })

  } catch (error: any) {
    console.error("Request password reset error:", error)
    res.status(500).json({ error: "Password reset request failed" })
  }
}

// Reset password with token
export async function resetPassword(req: Request, res: Response) {
  try {
    const { token, newPassword } = req.body

    if (!token || !newPassword) {
      return res.status(400).json({ error: "Reset token and new password are required" })
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters long" })
    }

    // Find user with valid reset token
    const collections = [
      SaasOwnerAccount, SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount
    ]

    let user: any = null
    let userModel: any = null

    for (const model of collections) {
      user = await model.findOne({
        passwordResetToken: token,
        passwordResetExpiry: { $gt: new Date() }
      })
      if (user) {
        userModel = model
        break
      }
    }

    if (!user) {
      return res.status(400).json({ error: "Invalid or expired reset token" })
    }

    // Hash new password and update
    const newPasswordHash = await hashPassword(newPassword)
    await userModel.findByIdAndUpdate(user._id, {
      passwordHash: newPasswordHash,
      passwordResetToken: undefined,
      passwordResetExpiry: undefined,
      loginAttempts: 0, // Reset failed login attempts
      lockedUntil: undefined
    })

    // Log password reset
    await ActivityLog.create({
      tenantId: user.tenantId,
      userId: user._id.toString(),
      userRole: user.role || "unknown",
      action: "password_reset_completed",
      method: "POST",
      endpoint: "/api/auth/reset-password",
      statusCode: 200
    })

    res.json({ message: "Password reset successfully" })

  } catch (error: any) {
    console.error("Reset password error:", error)
    res.status(500).json({ error: "Password reset failed" })
  }
}

// Validate session/token
export async function validateSession(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser

    if (!user) {
      return res.status(401).json({ error: "Invalid session" })
    }

    // Check if user still exists and is active
    let userModel: any
    switch (user.role) {
      case "saas_owner":
        userModel = SaasOwnerAccount
        break
      case "school_admin":
        userModel = SchoolAdminAccount
        break
      case "teacher":
        userModel = TeacherAccount
        break
      case "student":
        userModel = StudentAccount
        break
      case "parent":
        userModel = ParentAccount
        break
    }

    const userData = await userModel.findById(user.sub).select("isActive")
    if (!userData || !userData.isActive) {
      return res.status(401).json({ error: "User account is not active" })
    }

    res.json({ 
      valid: true,
      user: {
        id: user.sub,
        role: user.role,
        tenantId: user.tenantId,
        loginId: user.loginId
      }
    })

  } catch (error: any) {
    console.error("Validate session error:", error)
    res.status(401).json({ error: "Invalid session" })
  }
}

// Refresh token
export async function refreshToken(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser

    if (!user) {
      return res.status(401).json({ error: "Invalid session" })
    }

    // Get fresh user data and generate new token
    let userModel: any
    switch (user.role) {
      case "saas_owner":
        userModel = SaasOwnerAccount
        break
      case "school_admin":
        userModel = SchoolAdminAccount
        break
      case "teacher":
        userModel = TeacherAccount
        break
      case "student":
        userModel = StudentAccount
        break
      case "parent":
        userModel = ParentAccount
        break
    }

    const userData = await userModel.findById(user.sub)
    if (!userData || !userData.isActive) {
      return res.status(401).json({ error: "User account is not active" })
    }

    // Generate new token
    const newToken = generateToken(userData, user.role, user.tenantId, user.schoolId)

    // Set new cookie
    res.cookie("session", newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    })

    res.json({ 
      message: "Token refreshed successfully",
      expiresAt: dayjs().add(24, "hour").toISOString()
    })

  } catch (error: any) {
    console.error("Refresh token error:", error)
    res.status(500).json({ error: "Token refresh failed" })
  }
}