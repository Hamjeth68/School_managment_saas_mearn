import { Router } from "express"
import { login, logout, me, validateLoginId, forgotPassword } from "../controllers/session.controller"

const router = Router()

router.get("/validate", validateLoginId)
router.post("/login", login)
router.post("/logout", logout)
router.get("/me", me)
router.post("/forgot-password", forgotPassword)

export default router
