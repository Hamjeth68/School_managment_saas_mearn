import { Router } from "express"
import { registerUser, createSchoolAdmin, createTeacher, createParent } from "../controllers/users.controller"
import { requireAuth, requireRole, requireTenantAccess } from "../middleware/auth"

const router = Router()

// SaaS Owner creates School Admin accounts
router.post("/createSchoolAdmin", requireAuth, requireRole("saas_owner"), createSchoolAdmin)

// School Admin creates Teacher accounts
router.post("/createTeacher", requireAuth, requireRole("school_admin"), requireTenantAccess, createTeacher)

// School Admin creates Parent accounts
router.post("/createParent", requireAuth, requireRole("school_admin"), requireTenantAccess, createParent)

// Backward compatibility: School Admin creates accounts
router.post("/register", requireAuth, requireRole("school_admin"), requireTenantAccess, registerUser)

export default router
