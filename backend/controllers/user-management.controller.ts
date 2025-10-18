import type { Request, Response } from "express"
import { SaasOwnerAccount, SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount } from "../models/Account.js"
import { School } from "../models/School.js"
import { hashPassword, verifyPassword } from "../utils/password.js"
import type { SessionUser } from "../middleware/auth.js"
import jwt from "jsonwebtoken"
import { ENV } from "../config/env.js"
import { ActivityLog } from "../models/Analytics.js"

// Get all users across all tenants (SaaS Owner only)
export async function getAllUsers(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    
    if (user.role !== "saas_owner") {
      return res.status(403).json({ error: "Only SaaS owners can access all users" })
    }

    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 50
    const role = req.query.role as string
    const tenantId = req.query.tenantId as string
    const search = req.query.search as string
    const status = req.query.status as string

    const skip = (page - 1) * limit

    // Build aggregation pipeline to get users from all collections
    const pipeline: any[] = []
    
    // Add match stage for filtering
    const matchStage: any = {}
    if (tenantId) matchStage.tenantId = tenantId
    if (search) {
      matchStage.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { loginId: { $regex: search, $options: 'i' } }
      ]
    }
    if (status === "active") matchStage.isActive = true
    else if (status === "inactive") matchStage.isActive = false

    if (Object.keys(matchStage).length > 0) {
      pipeline.push({ $match: matchStage })
    }

    // Add user type and pagination
    pipeline.push(
      { $addFields: { userType: "admin" } },
      { $skip: skip },
      { $limit: limit }
    )

    let users: any[] = []
    let totalCount = 0

    // Get users based on role filter
    if (!role || role === "admin") {
      const [adminUsers, adminCount] = await Promise.all([
        SchoolAdminAccount.aggregate(pipeline),
        SchoolAdminAccount.countDocuments(matchStage)
      ])
      users.push(...adminUsers.map(u => ({ ...u, role: "school_admin" })))
      totalCount += adminCount
    }

    if (!role || role === "teacher") {
      const [teacherUsers, teacherCount] = await Promise.all([
        TeacherAccount.aggregate(pipeline),
        TeacherAccount.countDocuments(matchStage)
      ])
      users.push(...teacherUsers.map(u => ({ ...u, role: "teacher" })))
      totalCount += teacherCount
    }

    if (!role || role === "student") {
      const [studentUsers, studentCount] = await Promise.all([
        StudentAccount.aggregate(pipeline),
        StudentAccount.countDocuments(matchStage)
      ])
      users.push(...studentUsers.map(u => ({ ...u, role: "student" })))
      totalCount += studentCount
    }

    if (!role || role === "parent") {
      const [parentUsers, parentCount] = await Promise.all([
        ParentAccount.aggregate(pipeline),
        ParentAccount.countDocuments(matchStage)
      ])
      users.push(...parentUsers.map(u => ({ ...u, role: "parent" })))
      totalCount += parentCount
    }

    // Get school information for each user
    const schoolIds = [...new Set(users.map(u => u.tenantId))]
    const schools = await School.find({ tenantId: { $in: schoolIds } }).select("tenantId displayName")
    const schoolMap = schools.reduce((acc, school) => {
      acc[school.tenantId] = school.displayName
      return acc
    }, {} as any)

    const totalPages = Math.ceil(totalCount / limit)

    res.json({
      users: users.map(user => ({
        id: user._id?.toString(),
        loginId: user.loginId,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        tenantId: user.tenantId,
        schoolName: schoolMap[user.tenantId] || "Unknown School",
        isActive: user.isActive,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt,
        permissions: user.permissions
      })),
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    })
  } catch (error: any) {
    console.error("Error fetching all users:", error)
    res.status(500).json({ error: "Failed to fetch users" })
  }
}

// Get users for a specific tenant
export async function getUsersByTenant(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const user = (req as any).user as SessionUser
    
    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 50
    const role = req.query.role as string
    const search = req.query.search as string
    const status = req.query.status as string

    const skip = (page - 1) * limit

    // Build filter
    const filter: any = { tenantId }
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { loginId: { $regex: search, $options: 'i' } }
      ]
    }
    if (status === "active") filter.isActive = true
    else if (status === "inactive") filter.isActive = false

    let users: any[] = []
    let totalCount = 0

    // Get users based on role filter
    if (!role || role === "admin") {
      const [adminUsers, adminCount] = await Promise.all([
        SchoolAdminAccount.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
        SchoolAdminAccount.countDocuments(filter)
      ])
      users.push(...adminUsers.map(u => ({ ...u.toJSON(), role: "school_admin" })))
      totalCount += adminCount
    }

    if (!role || role === "teacher") {
      const [teacherUsers, teacherCount] = await Promise.all([
        TeacherAccount.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
        TeacherAccount.countDocuments(filter)
      ])
      users.push(...teacherUsers.map(u => ({ ...u.toJSON(), role: "teacher" })))
      totalCount += teacherCount
    }

    if (!role || role === "student") {
      const [studentUsers, studentCount] = await Promise.all([
        StudentAccount.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
        StudentAccount.countDocuments(filter)
      ])
      users.push(...studentUsers.map(u => ({ ...u.toJSON(), role: "student" })))
      totalCount += studentCount
    }

    if (!role || role === "parent") {
      const [parentUsers, parentCount] = await Promise.all([
        ParentAccount.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
        ParentAccount.countDocuments(filter)
      ])
      users.push(...parentUsers.map(u => ({ ...u.toJSON(), role: "parent" })))
      totalCount += parentCount
    }

    const totalPages = Math.ceil(totalCount / limit)

    res.json({
      users: users.map(user => ({
        id: user._id?.toString(),
        loginId: user.loginId,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isActive: user.isActive,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt,
        permissions: user.permissions,
        // Role-specific fields
        ...(user.role === "student" && { studentId: user.studentId }),
        ...(user.role === "parent" && { studentIds: user.studentIds }),
        ...(user.role === "teacher" && { teacherId: user.teacherId }),
      })),
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    })
  } catch (error: any) {
    console.error("Error fetching users by tenant:", error)
    res.status(500).json({ error: "Failed to fetch users" })
  }
}

// Create a new user
export async function createUser(req: Request, res: Response) {
  try {
    const {
      tenantId,
      role,
      loginId,
      email,
      password,
      firstName,
      lastName,
      phone,
      permissions,
      // Role-specific fields
      studentId,
      teacherId,
      parentId,
      studentIds
    } = req.body

    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    // Validate required fields
    if (!tenantId || !role || !loginId || !password) {
      return res.status(400).json({ error: "Tenant ID, role, login ID, and password are required" })
    }

    // Check if user already exists
    const collections = [SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount]
    for (const collection of collections) {
      const existingUser = await collection.findOne({ 
        $or: [
          { loginId: loginId.toLowerCase() },
          ...(email ? [{ email: email.toLowerCase() }] : [])
        ]
      })
      if (existingUser) {
        return res.status(409).json({ error: "User with this login ID or email already exists" })
      }
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user based on role
    let newUser: any
    const baseUserData = {
      tenantId,
      loginId: loginId.toLowerCase(),
      email: email?.toLowerCase(),
      passwordHash,
      firstName,
      lastName,
      phone,
      isActive: true,
      createdBy: user.sub,
    }

    switch (role) {
      case "school_admin":
        newUser = await SchoolAdminAccount.create({
          ...baseUserData,
          permissions: permissions || {
            students: { read: true, write: true, delete: false },
            teachers: { read: true, write: true, delete: false },
            parents: { read: true, write: false, delete: false },
            academics: { read: true, write: true, delete: false },
            fees: { read: true, write: true, delete: false },
            hr: { read: true, write: false, delete: false },
            attendance: { read: true, write: true, delete: false },
            reports: { read: true, write: false, delete: false },
            settings: { read: true, write: true, delete: false }
          }
        })
        break

      case "teacher":
        if (!teacherId) {
          return res.status(400).json({ error: "Teacher ID is required for teacher accounts" })
        }
        newUser = await TeacherAccount.create({
          ...baseUserData,
          teacherId
        })
        break

      case "student":
        if (!studentId) {
          return res.status(400).json({ error: "Student ID is required for student accounts" })
        }
        newUser = await StudentAccount.create({
          ...baseUserData,
          studentId
        })
        break

      case "parent":
        if (!parentId) {
          return res.status(400).json({ error: "Parent ID is required for parent accounts" })
        }
        newUser = await ParentAccount.create({
          ...baseUserData,
          parentId,
          studentIds: studentIds || []
        })
        break

      default:
        return res.status(400).json({ error: "Invalid role" })
    }

    // Log activity
    await ActivityLog.create({
      tenantId,
      userId: user.sub,
      userRole: user.role,
      action: "user_created",
      resource: "user",
      resourceId: newUser._id.toString(),
      metadata: new Map([
        ["targetRole", role],
        ["targetLoginId", loginId]
      ])
    })

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser._id.toString(),
        loginId: newUser.loginId,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role,
        tenantId: newUser.tenantId,
        isActive: newUser.isActive,
        createdAt: newUser.createdAt
      }
    })
  } catch (error: any) {
    console.error("Error creating user:", error)
    res.status(500).json({ error: "Failed to create user" })
  }
}

// Update user
export async function updateUser(req: Request, res: Response) {
  try {
    const { userId } = req.params
    const { role } = req.query
    const updates = req.body
    const user = (req as any).user as SessionUser

    // Get the appropriate collection based on role
    let UserModel: any
    switch (role) {
      case "school_admin":
        UserModel = SchoolAdminAccount
        break
      case "teacher":
        UserModel = TeacherAccount
        break
      case "student":
        UserModel = StudentAccount
        break
      case "parent":
        UserModel = ParentAccount
        break
      default:
        return res.status(400).json({ error: "Invalid or missing role parameter" })
    }

    // Find user and check authorization
    const targetUser = await UserModel.findById(userId)
    if (!targetUser) {
      return res.status(404).json({ error: "User not found" })
    }

    if (user.role !== "saas_owner" && user.tenantId !== targetUser.tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    // Validate updates
    const allowedUpdates = [
      'firstName', 'lastName', 'email', 'phone', 'isActive', 'permissions',
      'studentId', 'teacherId', 'parentId', 'studentIds'
    ]
    
    const updateFields: any = {}
    for (const key of Object.keys(updates)) {
      if (allowedUpdates.includes(key)) {
        updateFields[key] = updates[key]
      }
    }

    // Handle email update
    if (updateFields.email) {
      updateFields.email = updateFields.email.toLowerCase()
      
      // Check if email already exists
      const existingUser = await UserModel.findOne({
        email: updateFields.email,
        _id: { $ne: userId }
      })
      if (existingUser) {
        return res.status(409).json({ error: "Email already exists" })
      }
    }

    updateFields.lastModifiedBy = user.sub
    updateFields.updatedAt = new Date()

    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true, runValidators: true }
    )

    // Log activity
    await ActivityLog.create({
      tenantId: targetUser.tenantId,
      userId: user.sub,
      userRole: user.role,
      action: "user_updated",
      resource: "user",
      resourceId: userId,
      metadata: new Map([
        ["targetRole", role],
        ["updatedFields", Object.keys(updateFields).join(", ")]
      ])
    })

    res.json({
      message: "User updated successfully",
      user: {
        id: updatedUser._id.toString(),
        loginId: updatedUser.loginId,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        phone: updatedUser.phone,
        role,
        isActive: updatedUser.isActive,
        permissions: updatedUser.permissions,
        updatedAt: updatedUser.updatedAt
      }
    })
  } catch (error: any) {
    console.error("Error updating user:", error)
    res.status(500).json({ error: "Failed to update user" })
  }
}

// Delete/deactivate user
export async function deleteUser(req: Request, res: Response) {
  try {
    const { userId } = req.params
    const { role } = req.query
    const { permanent } = req.body
    const user = (req as any).user as SessionUser

    // Get the appropriate collection based on role
    let UserModel: any
    switch (role) {
      case "school_admin":
        UserModel = SchoolAdminAccount
        break
      case "teacher":
        UserModel = TeacherAccount
        break
      case "student":
        UserModel = StudentAccount
        break
      case "parent":
        UserModel = ParentAccount
        break
      default:
        return res.status(400).json({ error: "Invalid or missing role parameter" })
    }

    // Find user and check authorization
    const targetUser = await UserModel.findById(userId)
    if (!targetUser) {
      return res.status(404).json({ error: "User not found" })
    }

    if (user.role !== "saas_owner" && user.tenantId !== targetUser.tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    let result: any
    if (permanent && user.role === "saas_owner") {
      // Permanent deletion (SaaS Owner only)
      await UserModel.findByIdAndDelete(userId)
      result = { message: "User permanently deleted" }
    } else {
      // Soft delete (deactivate)
      await UserModel.findByIdAndUpdate(userId, {
        isActive: false,
        lastModifiedBy: user.sub
      })
      result = { message: "User deactivated successfully" }
    }

    // Log activity
    await ActivityLog.create({
      tenantId: targetUser.tenantId,
      userId: user.sub,
      userRole: user.role,
      action: permanent ? "user_deleted" : "user_deactivated",
      resource: "user",
      resourceId: userId,
      metadata: new Map([
        ["targetRole", role],
        ["targetLoginId", targetUser.loginId]
      ])
    })

    res.json(result)
  } catch (error: any) {
    console.error("Error deleting user:", error)
    res.status(500).json({ error: "Failed to delete user" })
  }
}

// Bulk operations on users
export async function bulkUpdateUsers(req: Request, res: Response) {
  try {
    const { userIds, operation, data } = req.body
    const user = (req as any).user as SessionUser

    if (!userIds || !Array.isArray(userIds) || !operation) {
      return res.status(400).json({ error: "Invalid bulk operation request" })
    }

    const results = {
      success: 0,
      failed: 0,
      errors: [] as string[]
    }

    // Process each user
    for (const userInfo of userIds) {
      try {
        const { id, role } = userInfo

        let UserModel: any
        switch (role) {
          case "school_admin":
            UserModel = SchoolAdminAccount
            break
          case "teacher":
            UserModel = TeacherAccount
            break
          case "student":
            UserModel = StudentAccount
            break
          case "parent":
            UserModel = ParentAccount
            break
          default:
            results.errors.push(`Invalid role for user ${id}`)
            results.failed++
            continue
        }

        // Check authorization
        const targetUser = await UserModel.findById(id)
        if (!targetUser) {
          results.errors.push(`User not found: ${id}`)
          results.failed++
          continue
        }

        if (user.role !== "saas_owner" && user.tenantId !== targetUser.tenantId) {
          results.errors.push(`Access denied for user: ${id}`)
          results.failed++
          continue
        }

        let updateOperation: any = {}

        switch (operation) {
          case "activate":
            updateOperation = { $set: { isActive: true, lastModifiedBy: user.sub } }
            break
          case "deactivate":
            updateOperation = { $set: { isActive: false, lastModifiedBy: user.sub } }
            break
          case "update_permissions":
            if (role === "school_admin" && data.permissions) {
              updateOperation = { 
                $set: { 
                  permissions: data.permissions,
                  lastModifiedBy: user.sub 
                } 
              }
            } else {
              results.errors.push(`Cannot update permissions for user: ${id}`)
              results.failed++
              continue
            }
            break
          default:
            results.errors.push(`Invalid operation: ${operation}`)
            results.failed++
            continue
        }

        await UserModel.updateOne({ _id: id }, updateOperation)
        results.success++

      } catch (error: any) {
        results.errors.push(`Error processing user ${userInfo.id}: ${error.message}`)
        results.failed++
      }
    }

    res.json({
      message: `Bulk ${operation} completed`,
      results
    })
  } catch (error: any) {
    console.error("Error in bulk user operation:", error)
    res.status(500).json({ error: "Bulk operation failed" })
  }
}

// Reset user password
export async function resetUserPassword(req: Request, res: Response) {
  try {
    const { userId } = req.params
    const { role } = req.query
    const { newPassword } = req.body
    const user = (req as any).user as SessionUser

    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters long" })
    }

    // Get the appropriate collection based on role
    let UserModel: any
    switch (role) {
      case "school_admin":
        UserModel = SchoolAdminAccount
        break
      case "teacher":
        UserModel = TeacherAccount
        break
      case "student":
        UserModel = StudentAccount
        break
      case "parent":
        UserModel = ParentAccount
        break
      default:
        return res.status(400).json({ error: "Invalid or missing role parameter" })
    }

    // Find user and check authorization
    const targetUser = await UserModel.findById(userId)
    if (!targetUser) {
      return res.status(404).json({ error: "User not found" })
    }

    if (user.role !== "saas_owner" && user.tenantId !== targetUser.tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    // Hash new password
    const passwordHash = await hashPassword(newPassword)

    // Update password
    await UserModel.findByIdAndUpdate(userId, {
      passwordHash,
      passwordResetToken: undefined,
      passwordResetExpiry: undefined,
      lastModifiedBy: user.sub
    })

    // Log activity
    await ActivityLog.create({
      tenantId: targetUser.tenantId,
      userId: user.sub,
      userRole: user.role,
      action: "password_reset",
      resource: "user",
      resourceId: userId,
      metadata: new Map([
        ["targetRole", role],
        ["targetLoginId", targetUser.loginId]
      ])
    })

    res.json({
      message: "Password reset successfully"
    })
  } catch (error: any) {
    console.error("Error resetting password:", error)
    res.status(500).json({ error: "Failed to reset password" })
  }
}

// Get user statistics
export async function getUserStatistics(req: Request, res: Response) {
  try {
    const { tenantId } = req.params
    const user = (req as any).user as SessionUser

    // Authorization check
    if (user.role !== "saas_owner" && user.tenantId !== tenantId) {
      return res.status(403).json({ error: "Access denied" })
    }

    const filter = tenantId && user.role !== "saas_owner" ? { tenantId } : {}

    const [
      adminStats,
      teacherStats,
      studentStats,
      parentStats,
      recentActivity
    ] = await Promise.all([
      SchoolAdminAccount.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            active: { $sum: { $cond: ["$isActive", 1, 0] } },
            inactive: { $sum: { $cond: ["$isActive", 0, 1] } }
          }
        }
      ]),
      TeacherAccount.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            active: { $sum: { $cond: ["$isActive", 1, 0] } },
            inactive: { $sum: { $cond: ["$isActive", 0, 1] } }
          }
        }
      ]),
      StudentAccount.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            active: { $sum: { $cond: ["$isActive", 1, 0] } },
            inactive: { $sum: { $cond: ["$isActive", 0, 1] } }
          }
        }
      ]),
      ParentAccount.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            active: { $sum: { $cond: ["$isActive", 1, 0] } },
            inactive: { $sum: { $cond: ["$isActive", 0, 1] } }
          }
        }
      ]),
      ActivityLog.find({
        ...(tenantId && { tenantId }),
        action: { $in: ["user_created", "user_updated", "user_deactivated"] }
      }).sort({ timestamp: -1 }).limit(10)
    ])

    res.json({
      statistics: {
        admins: adminStats[0] || { total: 0, active: 0, inactive: 0 },
        teachers: teacherStats[0] || { total: 0, active: 0, inactive: 0 },
        students: studentStats[0] || { total: 0, active: 0, inactive: 0 },
        parents: parentStats[0] || { total: 0, active: 0, inactive: 0 }
      },
      recentActivity: recentActivity.map(activity => ({
        action: activity.action,
        resource: activity.resource,
        timestamp: activity.timestamp,
        metadata: Object.fromEntries(activity.metadata || new Map())
      }))
    })
  } catch (error: any) {
    console.error("Error fetching user statistics:", error)
    res.status(500).json({ error: "Failed to fetch user statistics" })
  }
}