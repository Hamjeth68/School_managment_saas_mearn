import type { Request, Response } from "express"
import { School } from "../models/School"
import { SaasOwnerAccount, SchoolAdminAccount, TeacherAccount, StudentAccount, ParentAccount } from "../models/Account"
import type { SessionUser } from "../middleware/auth"
import { hashPassword, verifyPassword } from "../utils/password"
import { realtimeService } from "../services/realtime.service.js"
import dayjs from "dayjs"
import { nanoid } from "nanoid"

// Middleware to ensure only SaaS owners can access these endpoints
function requireSaasOwner(req: Request, res: Response, next: any) {
  const user = (req as any).user as SessionUser
  if (user.role !== "saas_owner") {
    return res.status(403).json({ error: "SaaS Owner access required" })
  }
  next()
}

// Dashboard KPIs for SaaS Owner
export async function getDashboardKPIs(req: Request, res: Response) {
  try {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    
    // Get all schools
    const allSchools = await School.find({}).exec()
    const activeSchools = allSchools.filter(s => s.isActive)
    
    // Calculate subscription metrics
    const subscriptionStats = allSchools.reduce((acc, school) => {
      const plan = school.subscription.plan
      acc[plan] = (acc[plan] || 0) + 1
      
      // Calculate revenue (mock calculation - you'd have real pricing)
      const planPrices = { basic: 99, standard: 199, premium: 399 }
      acc.totalRevenue += planPrices[plan as keyof typeof planPrices] || 0
      
      return acc
    }, { basic: 0, standard: 0, premium: 0, totalRevenue: 0 })
    
    // Get recent signups
    const recentSchools = await School.find({
      createdAt: { $gte: thirtyDaysAgo }
    }).countDocuments()
    
    // Get user counts across all tenants
    const [totalAdmins, totalTeachers, totalStudents, totalParents] = await Promise.all([
      SchoolAdminAccount.countDocuments({ isActive: true }),
      TeacherAccount.countDocuments({ isActive: true }),
      StudentAccount.countDocuments({ isActive: true }),
      ParentAccount.countDocuments({ isActive: true })
    ])
    
    const totalUsers = totalAdmins + totalTeachers + totalStudents + totalParents
    
    // System health metrics (mock - you'd get these from monitoring)
    const systemHealth = {
      uptime: process.uptime(),
      apiLatency: Math.random() * 100 + 50, // Mock latency
      dbLatency: Math.random() * 20 + 10,
      errorRate: Math.random() * 2, // Mock error rate %
    }
    
    res.json({
      success: true,
      data: {
        // Revenue metrics
        mrr: subscriptionStats.totalRevenue, // Monthly Recurring Revenue
        arr: subscriptionStats.totalRevenue * 12, // Annual Recurring Revenue
        
        // Tenant metrics
        totalSchools: allSchools.length,
        activeSchools: activeSchools.length,
        newSchoolsLast30Days: recentSchools,
        
        // User metrics
        totalUsers,
        activeUsers: totalUsers, // Mock - you'd calculate actual active users
        adminUsers: totalAdmins,
        teacherUsers: totalTeachers,
        studentUsers: totalStudents,
        parentUsers: totalParents,
        
        // Subscription breakdown
        subscriptionBreakdown: {
          basic: subscriptionStats.basic,
          standard: subscriptionStats.standard,
          premium: subscriptionStats.premium
        },
        
        // System metrics
        systemHealth,
        
        // Growth metrics (mock - you'd calculate from historical data)
        monthlyGrowthRate: Math.random() * 10 + 5, // 5-15% growth
        churnRate: Math.random() * 3 + 1, // 1-4% churn
        arpu: subscriptionStats.totalRevenue / Math.max(allSchools.length, 1), // Average Revenue Per User
      }
    })
    
  } catch (error: any) {
    console.error("Error fetching dashboard KPIs:", error)
    res.status(500).json({ 
      success: false,
      error: "Failed to fetch dashboard data",
      message: error.message 
    })
  }
}

// Get all schools with filtering and pagination
export async function getSchools(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20
    const search = req.query.search as string
    const status = req.query.status as string
    const plan = req.query.plan as string
    
    // Build filter
    const filter: any = {}
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { displayName: { $regex: search, $options: 'i' } },
        { 'contactInfo.email': { $regex: search, $options: 'i' } }
      ]
    }
    
    if (status) {
      if (status === 'active') filter.isActive = true
      else if (status === 'inactive') filter.isActive = false
      else filter['subscription.status'] = status
    }
    
    if (plan) {
      filter['subscription.plan'] = plan
    }
    
    const skip = (page - 1) * limit
    
    const [schools, total] = await Promise.all([
      School.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      School.countDocuments(filter)
    ])
    
    const totalPages = Math.ceil(total / limit)
    
    res.json({
      success: true,
      data: {
        schools: schools.map(school => ({
          id: school._id.toString(),
          tenantId: school.tenantId,
          name: school.name,
          displayName: school.displayName,
          contactInfo: school.contactInfo,
          subscription: school.subscription,
          isActive: school.isActive,
          createdAt: school.createdAt,
          updatedAt: school.updatedAt,
          settings: school.settings,
          stats: {
            totalUsers: 0, // Will be populated by separate queries
            students: 0,
            teachers: 0,
            admins: 0,
            parents: 0
          }
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      }
    })
    
  } catch (error: any) {
    console.error("Error fetching schools:", error)
    res.status(500).json({ 
      success: false,
      error: "Failed to fetch schools",
      message: error.message 
    })
  }
}

// Get specific school details
export async function getSchool(req: Request, res: Response) {
  try {
    const { schoolId } = req.params
    
    const school = await School.findById(schoolId).exec()
    if (!school) {
      return res.status(404).json({ error: "School not found" })
    }
    
    // Get related stats
    const [adminCount, teacherCount, studentCount, parentCount] = await Promise.all([
      SchoolAdminAccount.countDocuments({ tenantId: school.tenantId, isActive: true }),
      TeacherAccount.countDocuments({ tenantId: school.tenantId, isActive: true }),
      StudentAccount.countDocuments({ tenantId: school.tenantId, isActive: true }),
      ParentAccount.countDocuments({ tenantId: school.tenantId, isActive: true })
    ])
    
    res.json({
      ...school.toJSON(),
      stats: {
        admins: adminCount,
        teachers: teacherCount,
        students: studentCount,
        parents: parentCount,
        totalUsers: adminCount + teacherCount + studentCount + parentCount
      }
    })
    
  } catch (error: any) {
    console.error("Error fetching school:", error)
    res.status(500).json({ error: "Failed to fetch school details" })
  }
}

// Update school details (subscription, status, etc.)
export async function updateSchool(req: Request, res: Response) {
  try {
    const { schoolId } = req.params
    const updates = req.body
    const user = (req as any).user as SessionUser
    
    // Validate updates
    const allowedUpdates = [
      'displayName', 'description', 'address', 'contactInfo', 'settings',
      'subscription', 'isActive', 'logo', 'domain'
    ]
    
    const updateFields: any = {}
    for (const key of Object.keys(updates)) {
      if (allowedUpdates.includes(key)) {
        updateFields[key] = updates[key]
      }
    }
    
    updateFields.lastModifiedBy = user.sub
    updateFields.updatedAt = new Date()
    
    const school = await School.findByIdAndUpdate(
      schoolId,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).exec()
    
    if (!school) {
      return res.status(404).json({ error: "School not found" })
    }
    
    // Send real-time notification
    realtimeService.notifyTenantUpdated({
      id: school._id.toString(),
      tenantId: school.tenantId,
      displayName: school.displayName,
      ...school.toJSON()
    })
    
    res.json({
      id: school._id.toString(),
      message: "School updated successfully",
      school: school.toJSON()
    })
    
  } catch (error: any) {
    console.error("Error updating school:", error)
    res.status(500).json({ error: "Failed to update school" })
  }
}

// Bulk operations on schools
export async function bulkUpdateSchools(req: Request, res: Response) {
  try {
    const { schoolIds, operation, data } = req.body
    const user = (req as any).user as SessionUser
    
    if (!schoolIds || !Array.isArray(schoolIds) || !operation) {
      return res.status(400).json({ error: "Invalid bulk operation request" })
    }
    
    let updateOperation: any = {}
    
    switch (operation) {
      case 'activate':
        updateOperation = { $set: { isActive: true, lastModifiedBy: user.sub } }
        break
      case 'suspend':
        updateOperation = { 
          $set: { 
            isActive: false, 
            'subscription.status': 'suspended',
            lastModifiedBy: user.sub 
          } 
        }
        break
      case 'changePlan':
        if (!data.plan) {
          return res.status(400).json({ error: "Plan is required for plan change operation" })
        }
        updateOperation = { 
          $set: { 
            'subscription.plan': data.plan,
            lastModifiedBy: user.sub 
          } 
        }
        break
      case 'delete':
        // Soft delete
        updateOperation = { 
          $set: { 
            isActive: false, 
            'subscription.status': 'inactive',
            lastModifiedBy: user.sub 
          } 
        }
        break
      default:
        return res.status(400).json({ error: "Invalid operation" })
    }
    
    const result = await School.updateMany(
      { _id: { $in: schoolIds } },
      updateOperation
    ).exec()
    
    res.json({
      message: `Bulk ${operation} completed`,
      modifiedCount: result.modifiedCount,
      matchedCount: result.matchedCount
    })
    
  } catch (error: any) {
    console.error("Error in bulk operation:", error)
    res.status(500).json({ error: "Bulk operation failed" })
  }
}

// Analytics - Revenue data over time
export async function getRevenueAnalytics(req: Request, res: Response) {
  try {
    const period = req.query.period as string || 'month'
    const months = parseInt(req.query.months as string) || 12
    
    // This is a mock implementation - in real app you'd have payment/invoice data
    const schools = await School.find({ isActive: true }).exec()
    
    const planPrices = { basic: 99, standard: 199, premium: 399 }
    const monthlyData = []
    
    for (let i = months - 1; i >= 0; i--) {
      const date = dayjs().subtract(i, 'month')
      
      // Mock revenue calculation
      let monthlyRevenue = 0
      schools.forEach(school => {
        const plan = school.subscription.plan as keyof typeof planPrices
        monthlyRevenue += planPrices[plan] || 0
        
        // Add some variance
        monthlyRevenue *= (0.8 + Math.random() * 0.4)
      })
      
      monthlyData.push({
        month: date.format('MMM YYYY'),
        date: date.toISOString(),
        revenue: Math.round(monthlyRevenue),
        newRevenue: Math.round(monthlyRevenue * 0.1),
        churnRevenue: Math.round(monthlyRevenue * 0.05)
      })
    }
    
    res.json(monthlyData)
    
  } catch (error: any) {
    console.error("Error fetching revenue analytics:", error)
    res.status(500).json({ error: "Failed to fetch revenue analytics" })
  }
}

// Activity logs across the platform
export async function getActivityLogs(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 50
    const tenantId = req.query.tenantId as string
    const severity = req.query.severity as string
    
    // This is a mock implementation - you'd have a proper audit log system
    const mockLogs = []
    const severities = ['info', 'warning', 'error', 'success']
    const actions = [
      'School Admin Created',
      'Subscription Updated', 
      'School Suspended',
      'Teacher Account Created',
      'Student Enrolled',
      'Payment Processed',
      'Login Attempt',
      'Password Reset',
      'Settings Updated'
    ]
    
    for (let i = 0; i < limit; i++) {
      const randomSchool = await School.findOne().skip(Math.floor(Math.random() * await School.countDocuments())).exec()
      
      mockLogs.push({
        id: `log_${Date.now()}_${i}`,
        title: actions[Math.floor(Math.random() * actions.length)],
        description: `Activity performed on ${randomSchool?.name || 'Unknown School'}`,
        type: 'system',
        severity: severities[Math.floor(Math.random() * severities.length)],
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        tenantId: randomSchool?.tenantId || 'unknown',
        metadata: {
          schoolId: randomSchool?._id.toString(),
          userAgent: 'SaaS Dashboard'
        }
      })
    }
    
    res.json({
      logs: mockLogs,
      pagination: {
        page,
        limit,
        total: 1000, // Mock total
        totalPages: Math.ceil(1000 / limit)
      }
    })
    
  } catch (error: any) {
    console.error("Error fetching activity logs:", error)
    res.status(500).json({ error: "Failed to fetch activity logs" })
  }
}

// Get platform-wide statistics
export async function getPlatformStats(req: Request, res: Response) {
  try {
    const [
      totalSchools,
      activeSchools,
      totalUsers,
      recentActivity
    ] = await Promise.all([
      School.countDocuments(),
      School.countDocuments({ isActive: true }),
      Promise.all([
        SchoolAdminAccount.countDocuments({ isActive: true }),
        TeacherAccount.countDocuments({ isActive: true }),
        StudentAccount.countDocuments({ isActive: true }),
        ParentAccount.countDocuments({ isActive: true })
      ]).then(counts => counts.reduce((sum, count) => sum + count, 0)),
      School.find().sort({ createdAt: -1 }).limit(5).select('name createdAt subscription.plan').exec()
    ])
    
    res.json({
      schools: {
        total: totalSchools,
        active: activeSchools,
        inactive: totalSchools - activeSchools
      },
      users: {
        total: totalUsers
      },
      recentSchools: recentActivity.map(school => ({
        id: school._id.toString(),
        name: school.name,
        plan: school.subscription.plan,
        createdAt: school.createdAt
      }))
    })
    
  } catch (error: any) {
    console.error("Error fetching platform stats:", error)
    res.status(500).json({ error: "Failed to fetch platform statistics" })
  }
}

// Update SaaS Owner login ID
export async function updateLoginId(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    const { newLoginId, currentPassword } = req.body
    
    if (!newLoginId || !currentPassword) {
      return res.status(400).json({ error: "New login ID and current password are required" })
    }
    
    // Find current SaaS owner account
    const saasOwner = await SaasOwnerAccount.findById(user.sub).exec()
    if (!saasOwner) {
      return res.status(404).json({ error: "Account not found" })
    }
    
    // Verify current password
    const passwordValid = await verifyPassword(currentPassword, saasOwner.passwordHash)
    if (!passwordValid) {
      return res.status(401).json({ error: "Current password is incorrect" })
    }
    
    // Check if new login ID already exists
    const existingAccount = await SaasOwnerAccount.findOne({ 
      loginId: newLoginId.toLowerCase(),
      _id: { $ne: user.sub } 
    }).exec()
    
    if (existingAccount) {
      return res.status(409).json({ error: "Login ID already exists" })
    }
    
    // Update login ID
    saasOwner.loginId = newLoginId.toLowerCase()
    saasOwner.email = newLoginId.toLowerCase()
    await saasOwner.save()
    
    res.json({
      message: "Login ID updated successfully",
      newLoginId: newLoginId.toLowerCase()
    })
    
  } catch (error: any) {
    console.error("Error updating login ID:", error)
    res.status(500).json({ error: "Failed to update login ID" })
  }
}

// Update SaaS Owner password
export async function updatePassword(req: Request, res: Response) {
  try {
    const user = (req as any).user as SessionUser
    const { currentPassword, newPassword } = req.body
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current password and new password are required" })
    }
    
    if (newPassword.length < 8) {
      return res.status(400).json({ error: "New password must be at least 8 characters long" })
    }
    
    // Find current SaaS owner account
    const saasOwner = await SaasOwnerAccount.findById(user.sub).exec()
    if (!saasOwner) {
      return res.status(404).json({ error: "Account not found" })
    }
    
    // Verify current password
    const passwordValid = await verifyPassword(currentPassword, saasOwner.passwordHash)
    if (!passwordValid) {
      return res.status(401).json({ error: "Current password is incorrect" })
    }
    
    // Hash new password
    const newPasswordHash = await hashPassword(newPassword)
    
    // Update password
    saasOwner.passwordHash = newPasswordHash
    saasOwner.passwordResetToken = undefined
    saasOwner.passwordResetExpiry = undefined
    await saasOwner.save()
    
    res.json({
      message: "Password updated successfully"
    })
    
  } catch (error: any) {
    console.error("Error updating password:", error)
    res.status(500).json({ error: "Failed to update password" })
  }
}

// Create new school with admin account
export async function createSchool(req: Request, res: Response) {
  try {
    console.log('[DEBUG] createSchool called with body:', JSON.stringify(req.body, null, 2))
    
    const {
      schoolName,
      displayName,
      address,
      contactEmail,
      contactPhone,
      domain,
      subscriptionPlan = 'basic',
      adminDetails
    } = req.body
    
    const user = (req as any).user as SessionUser
    console.log('[DEBUG] User:', user?.sub, user?.role)
    
    // Validate required fields
    if (!schoolName || !displayName || !contactEmail || !adminDetails) {
      console.log('[DEBUG] Missing required fields validation failed')
      return res.status(400).json({ 
        error: "School name, display name, contact email, and admin details are required" 
      })
    }
    
    if (!adminDetails.firstName || !adminDetails.lastName || !adminDetails.email || !adminDetails.password) {
      return res.status(400).json({ 
        error: "Admin first name, last name, email, and password are required" 
      })
    }
    
    // Generate unique tenant ID
    const tenantId = `school_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // Check if school name already exists
    console.log('[DEBUG] Checking for existing school with name:', schoolName.toLowerCase())
    const existingSchoolByName = await School.findOne({
      name: schoolName.toLowerCase()
    }).exec()
    
    if (existingSchoolByName) {
      console.log('[DEBUG] Found existing school by name:', existingSchoolByName.name, existingSchoolByName.displayName)
      return res.status(409).json({ 
        success: false,
        error: `A school with the name '${schoolName}' already exists. Please choose a different name.`,
        field: 'schoolName'
      })
    }
    console.log('[DEBUG] No existing school found with name:', schoolName.toLowerCase())
    
    // Check if domain already exists (if provided)
    if (domain) {
      const existingSchoolByDomain = await School.findOne({
        domain: domain.toLowerCase()
      }).exec()
      
      if (existingSchoolByDomain) {
        return res.status(409).json({ 
          success: false,
          error: `The domain '${domain}' is already in use by another school. Please choose a different domain.`,
          field: 'domain'
        })
      }
    }
    
    // Check if contact email already exists
    const existingContactEmail = await School.findOne({
      'contactInfo.email': contactEmail.toLowerCase()
    }).exec()
    
    if (existingContactEmail) {
      return res.status(409).json({ 
        success: false,
        error: `The contact email '${contactEmail}' is already in use by another school. Please use a different contact email.`,
        field: 'contactEmail'
      })
    }
    
    // Check if admin email already exists
    const existingAdmin = await SchoolAdminAccount.findOne({ 
      email: adminDetails.email.toLowerCase() 
    }).exec()
    
    if (existingAdmin) {
      return res.status(409).json({ 
        success: false,
        error: `The email '${adminDetails.email}' is already registered. Please use a different email for the admin account.`,
        field: 'adminEmail'
      })
    }
    
    // Hash admin password
    const adminPasswordHash = await hashPassword(adminDetails.password)
    
    // Create school
    const school = new School({
      tenantId,
      name: schoolName.toLowerCase().replace(/\s+/g, '_'),
      displayName,
      description: `${displayName} - Educational Institution`,
      address: {
        street: address || 'Not specified',
        city: 'Not specified',
        state: 'Not specified', 
        zipCode: 'Not specified',
        country: 'Not specified'
      },
      domain: domain?.toLowerCase(),
      contactInfo: {
        email: contactEmail.toLowerCase(),
        phone: contactPhone || '',
        address: address || ''
      },
      subscription: {
        plan: subscriptionPlan,
        status: 'active',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days trial
      },
      isActive: true,
      createdBy: user.sub,
      settings: {
        timezone: 'UTC',
        dateFormat: 'DD/MM/YYYY',
        language: 'en',
        currency: 'USD'
      }
    })
    
    // Create admin account
    const admin = new SchoolAdminAccount({
      tenantId,
      loginId: adminDetails.email.toLowerCase(),
      email: adminDetails.email.toLowerCase(),
      passwordHash: adminPasswordHash,
      firstName: adminDetails.firstName,
      lastName: adminDetails.lastName,
      phone: adminDetails.phone || '',
      address: adminDetails.address || '',
      isActive: true,
      permissions: [
        "students:read", "students:write", "students:delete",
        "teachers:read", "teachers:write", "teachers:delete",
        "parents:read", "parents:write",
        "academics:read", "academics:write", "academics:delete",
        "fees:read", "fees:write",
        "hr:read", "hr:write",
        "attendance:read", "attendance:write",
        "reports:read",
        "settings:read", "settings:write"
      ],
      schoolId: school._id.toString(),
      createdBy: user.sub
    })
    
    // Save both documents
    await Promise.all([school.save(), admin.save()])
    
    // Send real-time notification
    realtimeService.notifyTenantCreated({
      id: school._id.toString(),
      tenantId: school.tenantId,
      name: school.name,
      displayName: school.displayName,
      contactInfo: school.contactInfo,
      subscription: school.subscription,
      isActive: school.isActive
    })
    
    res.status(201).json({
      success: true,
      message: "School and admin created successfully",
      data: {
        school: {
          id: school._id.toString(),
          tenantId: school.tenantId,
          name: school.name,
          displayName: school.displayName,
          contactInfo: school.contactInfo,
          subscription: school.subscription,
          isActive: school.isActive,
          createdAt: school.createdAt
        },
        admin: {
          id: admin._id.toString(),
          email: admin.email,
          firstName: admin.firstName,
          lastName: admin.lastName,
          isActive: admin.isActive
        }
      }
    })
    
  } catch (error: any) {
    console.error("Error creating school:", error)
    res.status(500).json({ 
      success: false,
      error: "Failed to create school",
      message: error.message 
    })
  }
}

// Export schools data to CSV
export async function exportSchools(req: Request, res: Response) {
  try {
    const format = req.query.format as string || 'csv'
    const status = req.query.status as string
    const plan = req.query.plan as string
    
    // Build filter
    const filter: any = {}
    if (status) {
      if (status === 'active') filter.isActive = true
      else if (status === 'inactive') filter.isActive = false
    }
    if (plan) filter['subscription.plan'] = plan
    
    // Get schools data
    const schools = await School.find(filter)
      .sort({ createdAt: -1 })
      .exec()
    
    // Get user counts for each school
    const schoolsWithStats = await Promise.all(
      schools.map(async (school) => {
        const [adminCount, teacherCount, studentCount, parentCount] = await Promise.all([
          SchoolAdminAccount.countDocuments({ tenantId: school.tenantId, isActive: true }),
          TeacherAccount.countDocuments({ tenantId: school.tenantId, isActive: true }),
          StudentAccount.countDocuments({ tenantId: school.tenantId, isActive: true }),
          ParentAccount.countDocuments({ tenantId: school.tenantId, isActive: true })
        ])
        
        return {
          id: school._id.toString(),
          tenantId: school.tenantId,
          name: school.name,
          displayName: school.displayName,
          email: school.contactInfo.email,
          phone: school.contactInfo.phone,
          address: school.contactInfo.address,
          domain: school.domain || '',
          subscriptionPlan: school.subscription.plan,
          subscriptionStatus: school.subscription.status,
          subscriptionStart: school.subscription.startDate.toISOString().split('T')[0],
          subscriptionEnd: school.subscription.endDate.toISOString().split('T')[0],
          isActive: school.isActive ? 'Active' : 'Inactive',
          totalAdmins: adminCount,
          totalTeachers: teacherCount,
          totalStudents: studentCount,
          totalParents: parentCount,
          totalUsers: adminCount + teacherCount + studentCount + parentCount,
          createdAt: school.createdAt.toISOString().split('T')[0],
          createdBy: school.createdBy
        }
      })
    )
    
    if (format === 'json') {
      res.json(schoolsWithStats)
    } else {
      // CSV format
      const csvHeaders = [
        'ID', 'Tenant ID', 'School Name', 'Display Name', 'Email', 'Phone', 'Address',
        'Domain', 'Subscription Plan', 'Subscription Status', 'Subscription Start', 'Subscription End',
        'Status', 'Total Admins', 'Total Teachers', 'Total Students', 'Total Parents', 'Total Users',
        'Created Date', 'Created By'
      ]
      
      const csvRows = schoolsWithStats.map(school => [
        school.id,
        school.tenantId,
        `"${school.name}"`,
        `"${school.displayName}"`,
        school.email,
        school.phone,
        `"${school.address}"`,
        school.domain,
        school.subscriptionPlan,
        school.subscriptionStatus,
        school.subscriptionStart,
        school.subscriptionEnd,
        school.isActive,
        school.totalAdmins,
        school.totalTeachers,
        school.totalStudents,
        school.totalParents,
        school.totalUsers,
        school.createdAt,
        school.createdBy
      ])
      
      const csvContent = [csvHeaders.join(','), ...csvRows.map(row => row.join(','))].join('\n')
      
      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', `attachment; filename="schools-export-${new Date().toISOString().split('T')[0]}.csv"`)
      res.send(csvContent)
    }
    
  } catch (error: any) {
    console.error("Error exporting schools:", error)
    res.status(500).json({ error: "Failed to export schools data" })
  }
}

// Bulk create schools from CSV/JSON data
export async function bulkCreateSchools(req: Request, res: Response) {
  try {
    const { schools } = req.body
    const user = (req as any).user as SessionUser
    
    if (!schools || !Array.isArray(schools)) {
      return res.status(400).json({ error: "Schools array is required" })
    }
    
    const results = {
      created: [],
      failed: [],
      total: schools.length
    }
    
    for (const schoolData of schools) {
      try {
        const {
          schoolName,
          displayName,
          contactEmail,
          contactPhone,
          address,
          domain,
          subscriptionPlan = 'basic',
          adminFirstName,
          adminLastName,
          adminEmail,
          adminPassword
        } = schoolData
        
        // Validate required fields
        if (!schoolName || !displayName || !contactEmail || !adminFirstName || !adminLastName || !adminEmail || !adminPassword) {
          results.failed.push({
            schoolName: schoolName || 'Unknown',
            error: 'Missing required fields'
          })
          continue
        }
        
        // Generate unique tenant ID
        const tenantId = `school_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        
        // Check if school already exists
        const existingSchool = await School.findOne({
          $or: [
            { name: schoolName.toLowerCase() },
            { 'contactInfo.email': contactEmail.toLowerCase() }
          ]
        }).exec()
        
        if (existingSchool) {
          results.failed.push({
            schoolName,
            error: 'School already exists'
          })
          continue
        }
        
        // Check if admin email already exists
        const existingAdmin = await SchoolAdminAccount.findOne({ 
          email: adminEmail.toLowerCase() 
        }).exec()
        
        if (existingAdmin) {
          results.failed.push({
            schoolName,
            error: 'Admin email already exists'
          })
          continue
        }
        
        // Hash admin password
        const adminPasswordHash = await hashPassword(adminPassword)
        
        // Create school
        const school = new School({
          tenantId,
          name: schoolName.toLowerCase().replace(/\s+/g, '_'),
          displayName,
          description: `${displayName} - Educational Institution`,
          address: address || '',
          domain: domain?.toLowerCase(),
          contactInfo: {
            email: contactEmail.toLowerCase(),
            phone: contactPhone || '',
            address: address || ''
          },
          subscription: {
            plan: subscriptionPlan,
            status: 'active',
            startDate: new Date(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          },
          isActive: true,
          createdBy: user.sub,
          settings: {
            timezone: 'UTC',
            dateFormat: 'DD/MM/YYYY',
            language: 'en',
            currency: 'USD'
          }
        })
        
        // Create admin account
        const admin = new SchoolAdminAccount({
          tenantId,
          loginId: adminEmail.toLowerCase(),
          email: adminEmail.toLowerCase(),
          passwordHash: adminPasswordHash,
          firstName: adminFirstName,
          lastName: adminLastName,
          phone: '',
          address: address || '',
          isActive: true,
          permissions: {
            students: { read: true, write: true, delete: true },
            teachers: { read: true, write: true, delete: true },
            parents: { read: true, write: true, delete: false },
            academics: { read: true, write: true, delete: true },
            fees: { read: true, write: true, delete: false },
            hr: { read: true, write: true, delete: false },
            attendance: { read: true, write: true, delete: false },
            reports: { read: true, write: false, delete: false },
            settings: { read: true, write: true, delete: false }
          },
          createdBy: user.sub
        })
        
        // Save both documents
        await Promise.all([school.save(), admin.save()])
        
        results.created.push({
          schoolId: school._id.toString(),
          schoolName: school.displayName,
          tenantId: school.tenantId,
          adminEmail: admin.email
        })
        
      } catch (error: any) {
        results.failed.push({
          schoolName: schoolData.schoolName || 'Unknown',
          error: error.message
        })
      }
    }
    
    res.json({
      message: `Bulk creation completed. Created: ${results.created.length}, Failed: ${results.failed.length}`,
      results
    })
    
  } catch (error: any) {
    console.error("Error in bulk create schools:", error)
    res.status(500).json({ error: "Bulk creation failed" })
  }
}

// Delete school and all associated data
export async function deleteSchool(req: Request, res: Response) {
  try {
    const { schoolId } = req.params
    const user = (req as any).user as SessionUser
    
    console.log('[DEBUG] deleteSchool called for school:', schoolId, 'by user:', user?.sub)
    
    // Find the school first
    const school = await School.findById(schoolId).exec()
    if (!school) {
      return res.status(404).json({ 
        success: false,
        error: "School not found" 
      })
    }
    
    console.log('[DEBUG] Found school:', school.displayName, school.tenantId)
    
    // Delete all associated admin accounts
    const deletedAdmins = await SchoolAdminAccount.deleteMany({
      tenantId: school.tenantId
    }).exec()
    
    console.log('[DEBUG] Deleted', deletedAdmins.deletedCount, 'admin accounts')
    
    // Delete all other associated accounts (teachers, students, parents)
    const deletedTeachers = await TeacherAccount.deleteMany({
      tenantId: school.tenantId
    }).exec()
    
    const deletedStudents = await StudentAccount.deleteMany({
      tenantId: school.tenantId
    }).exec()
    
    const deletedParents = await ParentAccount.deleteMany({
      tenantId: school.tenantId
    }).exec()
    
    console.log('[DEBUG] Deleted accounts - Teachers:', deletedTeachers.deletedCount, 
                'Students:', deletedStudents.deletedCount, 'Parents:', deletedParents.deletedCount)
    
    // Delete the school itself
    await School.findByIdAndDelete(schoolId).exec()
    
    console.log('[DEBUG] Deleted school:', school.displayName)
    
    // Send real-time notification
    realtimeService.notifyTenantDeleted({
      id: schoolId,
      tenantId: school.tenantId,
      displayName: school.displayName
    })
    
    res.json({
      success: true,
      message: `School "${school.displayName}" and all associated data have been permanently deleted`,
      deletedCounts: {
        admins: deletedAdmins.deletedCount,
        teachers: deletedTeachers.deletedCount,
        students: deletedStudents.deletedCount,
        parents: deletedParents.deletedCount
      }
    })
    
  } catch (error: any) {
    console.error("Error deleting school:", error)
    res.status(500).json({ 
      success: false,
      error: "Failed to delete school",
      message: error.message 
    })
  }
}

export { 
  requireSaasOwner,
}
