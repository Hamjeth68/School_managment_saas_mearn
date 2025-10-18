import { Router } from "express"
import multer from "multer"
import { asyncHandler } from "../utils/asyncHandler.js"
import { StudentController } from "../controllers/student.controller.js"
import { studentCreateSchema, studentUpdateSchema } from "../validators/student.js"
import type { z } from "zod"

const router = Router()
const upload = multer({ dest: "uploads/" })

// Validation helpers
function validate(schema: z.ZodSchema<any>) {
  return (req: any, res: any, next: any) => {
    const parsing = schema.safeParse({ ...req.body })
    if (!parsing.success) {
      return res.status(400).json({ error: { message: parsing.error.errors.map((e) => e.message).join(", ") } })
    }
    next()
  }
}

// CRUD + listing
router.get("/", asyncHandler(StudentController.list))
router.get("/search", asyncHandler(StudentController.search))
router.get("/analytics", asyncHandler(StudentController.analytics))
router.get("/analytics/attendance", asyncHandler(StudentController.attendanceAnalytics))
router.get("/analytics/performance", asyncHandler(StudentController.performanceAnalytics))
router.get("/analytics/fees", asyncHandler(StudentController.feeAnalytics))
router.get("/audit-logs", asyncHandler(StudentController.auditLogs))
router.get("/filter-options", asyncHandler(StudentController.filterOptions))
router.get("/:id", asyncHandler(StudentController.get))
router.post("/", validate(studentCreateSchema), asyncHandler(StudentController.create))
router.put("/:id", validate(studentUpdateSchema), asyncHandler(StudentController.update))
router.delete("/:id", asyncHandler(StudentController.remove))

// Accounts
router.post("/:studentId/account", asyncHandler(StudentController.generateStudentAccount))
router.post("/:studentId/parent-account", asyncHandler(StudentController.generateParentAccount))
router.post("/accounts/:accountType/:accountId/reset-password", asyncHandler(StudentController.resetPassword))
router.put("/accounts/:accountType/:accountId/2fa", asyncHandler(StudentController.toggleTwoFactor))

// Bulk + export
router.post("/bulk/update", asyncHandler(StudentController.bulkUpdate))
router.post("/bulk/delete", asyncHandler(StudentController.bulkDelete))
router.post("/export", asyncHandler(StudentController.export))

// Documents
router.post("/:studentId/documents", upload.single("file"), asyncHandler(StudentController.uploadDocument))
router.put("/:studentId/documents/:documentId/verify", asyncHandler(StudentController.verifyDocument))

// Notifications
router.post("/notifications/send", asyncHandler(StudentController.sendNotification))

// ID card generation routes
router.post("/:studentId/id-card", asyncHandler(StudentController.generateIdCard))
router.post("/id-cards/bulk", asyncHandler(StudentController.bulkGenerateIdCards))

export default router
