import { Router } from "express"
import { requireAuth } from "../middleware/auth.js"
import {
  login,
  logout,
  getCurrentUser,
  changePassword,
  requestPasswordReset,
  resetPassword,
  validateSession,
  refreshToken
} from "../controllers/auth.controller.js"

const router = Router()

// Public routes
router.post("/login", login)
router.post("/request-password-reset", requestPasswordReset)
router.post("/reset-password", resetPassword)
router.get("/validate", validateSession) // Can use optional auth middleware

// Protected routes
router.use(requireAuth)
router.post("/logout", logout)
router.get("/me", getCurrentUser)
router.post("/change-password", changePassword)
router.post("/refresh", refreshToken)

export default router