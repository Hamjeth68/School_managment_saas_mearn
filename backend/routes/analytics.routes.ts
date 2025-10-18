import { Router } from "express"
import { requireAuth, requireRole } from "../middleware/auth.js"
import {
  getDashboardAnalytics,
  getUserEngagementAnalytics,
  getPerformanceAnalytics,
  getCohortAnalysis,
  getCustomAnalytics,
  logEvent,
  getRealTimeAnalytics
} from "../controllers/analytics.controller.js"

const router = Router()

// All routes require authentication
router.use(requireAuth)

// Event logging (all authenticated users can log events)
router.post("/events", logEvent)

// User engagement analytics (tenant-specific or global for SaaS owners)
router.get("/engagement", getUserEngagementAnalytics)

// SaaS Owner only routes
router.get("/dashboard", requireRole("saas_owner"), getDashboardAnalytics)
router.get("/performance", requireRole("saas_owner"), getPerformanceAnalytics)
router.get("/cohorts", requireRole("saas_owner"), getCohortAnalysis)
router.get("/realtime", requireRole("saas_owner"), getRealTimeAnalytics)
router.post("/custom", requireRole("saas_owner"), getCustomAnalytics)

export default router