import { Router } from "express"
import { requireAuth, requireRole } from "../middleware/auth"
import {
  getDashboardKPIs,
  getSchools,
  getSchool,
  createSchool,
  updateSchool,
  deleteSchool,
  bulkUpdateSchools,
  bulkCreateSchools,
  exportSchools,
  getRevenueAnalytics,
  getActivityLogs,
  getPlatformStats,
  updateLoginId,
  updatePassword,
  requireSaasOwner
} from "../controllers/saas.controller"

const router = Router()

// All routes require SaaS Owner authentication
router.use(requireAuth)
router.use(requireRole("saas_owner"))
router.use(requireSaasOwner)

// Dashboard & Analytics
router.get("/dashboard/kpis", getDashboardKPIs)
router.get("/dashboard/stats", getPlatformStats)
router.get("/analytics/revenue", getRevenueAnalytics)
router.get("/analytics/activity", getActivityLogs)

// School Management
router.get("/schools", getSchools)
router.get("/schools/export", exportSchools)
router.get("/schools/:schoolId", getSchool)
router.post("/schools", createSchool)
router.put("/schools/:schoolId", updateSchool)
router.delete("/schools/:schoolId", deleteSchool)
router.post("/schools/bulk", bulkUpdateSchools)
router.post("/schools/bulk-create", bulkCreateSchools)

// Account Management
router.put("/account/login-id", updateLoginId)
router.put("/account/password", updatePassword)

export default router
