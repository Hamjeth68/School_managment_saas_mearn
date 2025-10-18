import { Router } from "express"
import {
  listTemplates,
  getTemplate,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  listComponents,
  createComponent,
  updateComponent,
  deleteComponent,
  getStudentFeeAccount,
  createFeeAccount,
  updateFeeAccount,
  generateFeesForStudent,
  generateBulkFees,
  listPayments,
  createPayment,
  updatePayment,
  verifyPayment,
  listDiscounts,
  createDiscount,
  updateDiscount,
  deleteDiscount,
  listLateFees,
  calculateLateFees,
  applyLateFees,
  listCollections,
  createCollection,
  updateCollection,
  listReports,
  generateReport,
  downloadReport,
  feeAnalytics,
  outstandingFees,
} from "../controllers/fees.controller"

export const feesRouter = Router()

// Templates
feesRouter.get("/templates", listTemplates)
feesRouter.get("/templates/:id", getTemplate)
feesRouter.post("/templates", createTemplate)
feesRouter.put("/templates/:id", updateTemplate)
feesRouter.delete("/templates/:id", deleteTemplate)

// Components
feesRouter.get("/components", listComponents)
feesRouter.post("/components", createComponent)
feesRouter.put("/components/:id", updateComponent)
feesRouter.delete("/components/:id", deleteComponent)

// Accounts
feesRouter.get("/students/:studentId/fee-account", getStudentFeeAccount)
feesRouter.post("/accounts", createFeeAccount)
feesRouter.put("/accounts/:id", updateFeeAccount)

// Generation
feesRouter.post("/generate", generateFeesForStudent)
feesRouter.post("/generate/bulk", generateBulkFees)

// Payments
feesRouter.get("/payments", listPayments)
feesRouter.post("/payments", createPayment)
feesRouter.put("/payments/:id", updatePayment)
feesRouter.post("/payments/:paymentId/verify", verifyPayment)

// Discounts
feesRouter.get("/discounts", listDiscounts)
feesRouter.post("/discounts", createDiscount)
feesRouter.put("/discounts/:id", updateDiscount)
feesRouter.delete("/discounts/:id", deleteDiscount)

// Late fees
feesRouter.get("/late-fees", listLateFees)
feesRouter.post("/late-fees/calculate/:studentId", calculateLateFees)
feesRouter.post("/late-fees/apply/:studentId", applyLateFees)

// Collections
feesRouter.get("/collections", listCollections)
feesRouter.post("/collections", createCollection)
feesRouter.put("/collections/:id", updateCollection)

// Reports
feesRouter.get("/reports", listReports)
feesRouter.post("/reports/generate", generateReport)
feesRouter.get("/reports/:reportId/download", downloadReport)

// Analytics
feesRouter.get("/analytics", feeAnalytics)
feesRouter.get("/outstanding", outstandingFees)

export default feesRouter
