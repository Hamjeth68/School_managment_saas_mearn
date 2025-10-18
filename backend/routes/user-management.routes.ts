import { Router } from "express"
import { requireAuth, requireRole } from "../middleware/auth.js"
import {
  getAllUsers,
  getUsersByTenant,
  createUser,
  updateUser,
  deleteUser,
  bulkUpdateUsers,
  resetUserPassword,
  getUserStatistics
} from "../controllers/user-management.controller.js"

const router = Router()

// All routes require authentication
router.use(requireAuth)

// SaaS Owner only - get all users across all tenants
router.get("/all", requireRole("saas_owner"), getAllUsers)

// Get users by tenant
router.get("/tenant/:tenantId", getUsersByTenant)
router.get("/tenant/:tenantId/statistics", getUserStatistics)

// User CRUD operations
router.post("/", createUser)
router.put("/:userId", updateUser)
router.delete("/:userId", deleteUser)

// Bulk operations
router.post("/bulk", bulkUpdateUsers)

// Password management
router.post("/:userId/reset-password", resetUserPassword)

export default router