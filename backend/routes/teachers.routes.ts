import { Router } from "express"
import multer from "multer"
import type { z } from "zod"
import { asyncHandler } from "../utils/asyncHandler"
import { TeacherController } from "../controllers/teacher.controller"
import { teacherCreateSchema, teacherUpdateSchema } from "../validators/teacher"

const router = Router()
const upload = multer({ dest: "uploads/" })

function validate(schema: z.ZodSchema<any>) {
  return (req: any, res: any, next: any) => {
    const parsing = schema.safeParse({ ...req.body })
    if (!parsing.success) {
      return res.status(400).json({ error: { message: parsing.error.errors.map((e) => e.message).join(", ") } })
    }
    next()
  }
}

// Listing + analytics
router.get("/", asyncHandler(TeacherController.list))
router.get("/search", asyncHandler(TeacherController.search))
router.get("/analytics", asyncHandler(TeacherController.analytics))
router.get("/filter-options", asyncHandler(TeacherController.filterOptions))

// CRUD
router.get("/:id", asyncHandler(TeacherController.get))
router.post("/", validate(teacherCreateSchema), asyncHandler(TeacherController.create))
router.put("/:id", validate(teacherUpdateSchema), asyncHandler(TeacherController.update))
router.delete("/:id", asyncHandler(TeacherController.remove))

// Documents
router.post("/:teacherId/documents", upload.single("file"), asyncHandler(TeacherController.uploadDocument))
router.put("/:teacherId/documents/:documentId/verify", asyncHandler(TeacherController.verifyDocument))

// Accounts
router.post("/:teacherId/account", asyncHandler(TeacherController.generateTeacherAccount))
router.post("/accounts/:accountId/reset-password", asyncHandler(TeacherController.resetPassword))
router.put("/accounts/:accountId/2fa", asyncHandler(TeacherController.toggleTwoFactor))

// Bulk + export
router.post("/bulk/update", asyncHandler(TeacherController.bulkUpdate))
router.post("/bulk/delete", asyncHandler(TeacherController.bulkDelete))
router.post("/export", asyncHandler(TeacherController.export))

export default router
