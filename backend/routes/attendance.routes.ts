import { Router } from "express"
import {
  bulkUpsert,
  getClassRecords,
  getClassSummary,
  getStudentStats,
  createQRSession,
  scanQR,
  deltaSync,
} from "../controllers/attendance.controller"

const router = Router()

router.post("/records/bulk", bulkUpsert)
router.get("/records", getClassRecords)
router.get("/summary", getClassSummary)
router.get("/stats/student/:studentId", getStudentStats)

router.post("/qr/session", createQRSession)
router.post("/qr/scan", scanQR)

router.get("/sync", deltaSync)

export default router
