import type { Request } from "express"
import { FeeComponentModel } from "../models/FeeComponent"
import { FeeTemplateModel } from "../models/FeeTemplate"
import { FeeAccountModel } from "../models/FeeAccount"
import { PaymentModel } from "../models/Payment"
import { FeeDiscountModel } from "../models/FeeDiscount"
import { LateFeeModel } from "../models/LateFee"
import { FeeCollectionModel } from "../models/FeeCollection"
import { FeeReportModel } from "../models/FeeReport"
import {
  feeComponentSchema,
  feeTemplateSchema,
  feeAccountCreateSchema,
  paymentCreateSchema,
  discountSchema,
  feeCollectionSchema,
  feeReportGenerateSchema,
} from "../validators/fees"
import { asyncHandler } from "../utils/asyncHandler"
import fs from "fs"
import path from "path"

const toTenant = (req: Request) => (req as any).tenantId as string

// Helpers
const generateId = () => `fs_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
const generateReceipt = () =>
  `RCP${Date.now()}${Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")}`

// Fee Components
export const listComponents = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const items = await FeeComponentModel.find({ tenantId }).sort({ createdAt: -1 })
  res.json(items)
})

export const createComponent = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = feeComponentSchema.parse(req.body)
  const item = await FeeComponentModel.create({ ...data, tenantId })
  res.status(201).json(item)
})

export const updateComponent = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = feeComponentSchema.partial().parse(req.body)
  const item = await FeeComponentModel.findOneAndUpdate({ _id: req.params.id, tenantId }, { $set: data }, { new: true })
  res.json(item)
})

export const deleteComponent = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  await FeeComponentModel.deleteOne({ _id: req.params.id, tenantId })
  res.status(204).end()
})

// Fee Templates
export const listTemplates = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const items = await FeeTemplateModel.find({ tenantId }).populate("components.componentId")
  res.json(items)
})

export const getTemplate = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const item = await FeeTemplateModel.findOne({ _id: req.params.id, tenantId }).populate("components.componentId")
  res.json(item)
})

export const createTemplate = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = feeTemplateSchema.parse(req.body)
  const item = await FeeTemplateModel.create({ ...data, tenantId })
  res.status(201).json(item)
})

export const updateTemplate = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = feeTemplateSchema.partial().parse(req.body)
  const item = await FeeTemplateModel.findOneAndUpdate({ _id: req.params.id, tenantId }, { $set: data }, { new: true })
  res.json(item)
})

export const deleteTemplate = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  await FeeTemplateModel.deleteOne({ _id: req.params.id, tenantId })
  res.status(204).end()
})

// Fee Accounts
export const getStudentFeeAccount = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId } = req.params
  const account = await FeeAccountModel.findOne({ studentId, tenantId }).lean()
  if (!account) return res.status(404).json({ message: "Fee account not found" })
  res.json(account)
})

export const createFeeAccount = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const payload = feeAccountCreateSchema.parse(req.body)

  const feeStructures = payload.feeStructures.map((s) => ({
    ...s,
    paidAmount: 0,
    pendingAmount: s.amount,
    status: "pending" as const,
  }))

  const totalAssigned = feeStructures.reduce((sum, f) => sum + f.amount, 0)

  const doc = await FeeAccountModel.create({
    tenantId,
    studentId: payload.studentId,
    academicYear: payload.academicYear,
    feeStructures,
    totalFeeAssigned: payload.totalFeeAssigned || totalAssigned,
    totalFeePaid: 0,
    totalPendingAmount: totalAssigned,
    totalOverdueAmount: 0,
    paymentHistory: [],
    discounts: [],
    lateFees: [],
    status: "current",
  })

  res.status(201).json(doc)
})

export const updateFeeAccount = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { id } = req.params
  const update = req.body
  const doc = await FeeAccountModel.findOneAndUpdate({ _id: id, tenantId }, { $set: update }, { new: true })
  res.json(doc)
})

// Fee Generation
export const generateFeesForStudent = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId, templateId } = req.body as { studentId: string; templateId: string }

  const template = await FeeTemplateModel.findOne({ _id: templateId, tenantId }).populate("components.componentId")
  if (!template) return res.status(404).json({ message: "Template not found" })

  const feeStructures = template.components.map((c) => {
    const amount = c.amountOverride ?? (c as any).componentId?.amount ?? 0
    const dueDate =
      c.dueDate ??
      (() => {
        const d = new Date()
        if (c.dueDayOfMonth) d.setDate(c.dueDayOfMonth)
        return d
      })()

    return {
      id: generateId(),
      category: (c as any).componentId?.category || "General",
      componentId: String(c.componentId),
      amount,
      dueDate,
      paidAmount: 0,
      pendingAmount: amount,
      status: "pending" as const,
    }
  })

  const totalAssigned = feeStructures.reduce((s, f) => s + f.amount, 0)

  const account =
    (await FeeAccountModel.findOne({ tenantId, studentId })) ||
    (await FeeAccountModel.create({
      tenantId,
      studentId,
      academicYear: template.academicYear,
      feeStructures,
      totalFeeAssigned: totalAssigned,
      totalFeePaid: 0,
      totalPendingAmount: totalAssigned,
      totalOverdueAmount: 0,
      paymentHistory: [],
      discounts: [],
      lateFees: [],
      status: "current",
    }))

  if (account && account.feeStructures?.length) {
    // merge structures if account exists
    const merged = [...account.feeStructures, ...feeStructures]
    const total = merged.reduce((s, f) => s + f.amount, 0)
    account.feeStructures = merged
    account.totalFeeAssigned = total
    account.totalPendingAmount = total - account.totalFeePaid
    await account.save()
  }

  res.json(account)
})

export const generateBulkFees = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentIds, templateId } = req.body as { studentIds: string[]; templateId: string; academicYear?: string }
  const success: string[] = []
  const failed: string[] = []

  for (const sid of studentIds) {
    try {
      const reqLike = { body: { studentId: sid, templateId }, params: {}, query: {}, headers: {} } as any
      const resLike = { json: (v: any) => v, status: (_: number) => ({ json: (v: any) => v }) } as any
      ;(reqLike as any).tenantId = tenantId
      await generateFeesForStudent(reqLike as any, resLike as any)
      success.push(sid)
    } catch {
      failed.push(sid)
    }
  }
  res.json({ success, failed })
})

// Payments
export const listPayments = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId, status, dateFrom, dateTo, page = "1", limit = "20" } = req.query as Record<string, string>
  const q: any = { tenantId }
  if (studentId) q.studentId = studentId
  if (status) q.status = status
  if (dateFrom || dateTo) {
    q.paymentDate = {}
    if (dateFrom) q.paymentDate.$gte = new Date(dateFrom)
    if (dateTo) q.paymentDate.$lte = new Date(dateTo)
  }
  const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
  const [items, total] = await Promise.all([
    PaymentModel.find(q).sort({ paymentDate: -1 }).skip(skip).limit(Number.parseInt(limit)),
    PaymentModel.countDocuments(q),
  ])
  res.json({
    payments: items,
    total,
    page: Number.parseInt(page),
    totalPages: Math.ceil(total / Number.parseInt(limit)),
  })
})

export const createPayment = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = paymentCreateSchema.parse(req.body)
  const receiptNumber = generateReceipt()

  const payment = await PaymentModel.create({
    tenantId,
    ...data,
    receiptNumber,
    status: "completed",
    paymentDate: data.paymentDate || new Date(),
  })

  // allocate to fee account
  const account = await FeeAccountModel.findOne({ tenantId, studentId: data.studentId })
  if (account) {
    let remaining = data.amount
    const targetIds = new Set(data.feeStructureIds)

    for (const fs of account.feeStructures) {
      if (remaining <= 0) break
      if (targetIds.size > 0 && !targetIds.has(fs.id)) continue
      const pending = fs.pendingAmount
      if (pending <= 0) continue
      const applied = Math.min(pending, remaining)
      fs.paidAmount += applied
      fs.pendingAmount -= applied
      fs.status = fs.pendingAmount <= 0 ? "paid" : "partial"
      remaining -= applied
    }

    account.totalFeePaid += data.amount
    account.totalPendingAmount = Math.max(0, account.totalFeeAssigned - account.totalFeePaid)
    account.lastPaymentDate = payment.paymentDate
    account.paymentHistory.push(String(payment._id))
    await account.save()
  }

  res.status(201).json(payment)
})

export const updatePayment = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { id } = req.params
  const update = req.body
  const item = await PaymentModel.findOneAndUpdate({ _id: id, tenantId }, { $set: update }, { new: true })
  res.json(item)
})

export const verifyPayment = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { paymentId } = req.params
  const item = await PaymentModel.findOneAndUpdate(
    { _id: paymentId, tenantId },
    { $set: { status: "verified" } },
    { new: true },
  )
  res.json(item)
})

// Discounts
export const listDiscounts = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId } = req.query as { studentId?: string }
  const q: any = { tenantId }
  if (studentId) q.studentId = studentId
  const items = await FeeDiscountModel.find(q).sort({ createdAt: -1 })
  res.json(items)
})

export const createDiscount = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = discountSchema.parse(req.body)
  const item = await FeeDiscountModel.create({ ...data, tenantId })
  res.status(201).json(item)
})

export const updateDiscount = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { id } = req.params
  const data = discountSchema.partial().parse(req.body)
  const item = await FeeDiscountModel.findOneAndUpdate({ _id: id, tenantId }, { $set: data }, { new: true })
  res.json(item)
})

export const deleteDiscount = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { id } = req.params
  await FeeDiscountModel.deleteOne({ _id: id, tenantId })
  res.status(204).end()
})

// Late Fees
export const listLateFees = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId } = req.query as { studentId?: string }
  const q: any = { tenantId }
  if (studentId) q.studentId = studentId
  const items = await LateFeeModel.find(q).sort({ createdAt: -1 })
  res.json(items)
})

export const calculateLateFees = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId } = req.params
  const today = new Date()
  const account = await FeeAccountModel.findOne({ tenantId, studentId })
  if (!account) return res.json([])

  const result = []
  for (const fs of account.feeStructures) {
    if (fs.pendingAmount > 0 && fs.dueDate < today) {
      const days = Math.ceil((today.getTime() - fs.dueDate.getTime()) / (1000 * 60 * 60 * 24))
      const computed = Math.max(0, Math.round(fs.pendingAmount * 0.01 * days * 100) / 100) // 1% per day
      const lf = await LateFeeModel.create({
        tenantId,
        studentId,
        feeStructureId: fs.id,
        rule: "per-day",
        value: 1,
        computedAmount: computed,
        fromDate: fs.dueDate,
        status: "calculated",
      })
      result.push(lf)
    }
  }
  res.json(result)
})

export const applyLateFees = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { studentId } = req.params
  const { lateFees } = req.body as { lateFees: Array<{ feeStructureId?: string; computedAmount: number }> }

  const account = await FeeAccountModel.findOne({ tenantId, studentId })
  if (!account) return res.status(404).json({ message: "Fee account not found" })

  let addTotal = 0
  for (const lf of lateFees) {
    addTotal += lf.computedAmount
  }

  // add as a new structure item
  const id = generateId()
  account.feeStructures.push({
    id,
    category: "Late Fee",
    amount: addTotal,
    dueDate: new Date(),
    paidAmount: 0,
    pendingAmount: addTotal,
    status: "pending",
  })

  account.totalFeeAssigned += addTotal
  account.totalPendingAmount += addTotal
  await account.save()

  await LateFeeModel.updateMany(
    { tenantId, studentId, status: "calculated" },
    { $set: { status: "applied", appliedAt: new Date() } },
  )

  res.json(account)
})

// Collections
export const listCollections = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { status, dateFrom, dateTo, page = "1", limit = "20" } = req.query as Record<string, string>
  const q: any = { tenantId }
  if (status) q.status = status
  if (dateFrom || dateTo) {
    q.createdAt = {}
    if (dateFrom) q.createdAt.$gte = new Date(dateFrom)
    if (dateTo) q.createdAt.$lte = new Date(dateTo)
  }
  const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
  const [items, total] = await Promise.all([
    FeeCollectionModel.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number.parseInt(limit)),
    FeeCollectionModel.countDocuments(q),
  ])
  res.json({
    collections: items,
    total,
    page: Number.parseInt(page),
    totalPages: Math.ceil(total / Number.parseInt(limit)),
  })
})

export const createCollection = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = feeCollectionSchema.parse(req.body)
  const item = await FeeCollectionModel.create({ ...data, tenantId })
  res.status(201).json(item)
})

export const updateCollection = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { id } = req.params
  const update = feeCollectionSchema.partial().parse(req.body)
  const item = await FeeCollectionModel.findOneAndUpdate({ _id: id, tenantId }, { $set: update }, { new: true })
  res.json(item)
})

// Reports
export const listReports = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { type, dateFrom, dateTo, page = "1", limit = "20" } = req.query as Record<string, string>
  const q: any = { tenantId }
  if (type) q.type = type
  if (dateFrom || dateTo) {
    q.createdAt = {}
    if (dateFrom) q.createdAt.$gte = new Date(dateFrom)
    if (dateTo) q.createdAt.$lte = new Date(dateTo)
  }
  const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
  const [items, total] = await Promise.all([
    FeeReportModel.find(q).sort({ createdAt: -1 }).skip(skip).limit(Number.parseInt(limit)),
    FeeReportModel.countDocuments(q),
  ])
  res.json({
    reports: items,
    total,
    page: Number.parseInt(page),
    totalPages: Math.ceil(total / Number.parseInt(limit)),
  })
})

export const generateReport = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const data = feeReportGenerateSchema.parse(req.body)
  const report = await FeeReportModel.create({ tenantId, ...data, status: "generating" })

  // Simulate generation + file persistence
  const dir = path.join(process.cwd(), "backend", "tmp", "reports")
  fs.mkdirSync(dir, { recursive: true })
  const filename = `${report._id}.${data.format === "excel" ? "xlsx" : data.format === "csv" ? "csv" : "pdf"}`
  const filePath = path.join(dir, filename)
  fs.writeFileSync(filePath, `Report ${data.type}\nFilters: ${JSON.stringify(data.filters)}\nFormat: ${data.format}`)

  report.status = "ready"
  report.filePath = filePath
  report.generatedAt = new Date()
  await report.save()

  res.status(201).json(report)
})

export const downloadReport = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { reportId } = req.params
  const r = await FeeReportModel.findOne({ _id: reportId, tenantId })
  if (!r || !r.filePath || !fs.existsSync(r.filePath)) {
    return res.status(404).json({ message: "Report not found" })
  }
  res.download(r.filePath)
})

// Analytics
export const feeAnalytics = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { dateFrom, dateTo, classId, academicYear } = req.query as Record<string, string>

  const paymentQuery: any = { tenantId, status: { $in: ["completed", "verified"] } }
  if (dateFrom || dateTo) {
    paymentQuery.paymentDate = {}
    if (dateFrom) paymentQuery.paymentDate.$gte = new Date(dateFrom)
    if (dateTo) paymentQuery.paymentDate.$lte = new Date(dateTo)
  }

  const [payments, accounts] = await Promise.all([
    PaymentModel.find(paymentQuery).lean(),
    FeeAccountModel.find({ tenantId, ...(academicYear ? { academicYear } : {}) }).lean(),
  ])

  const totalRevenue = payments.reduce((s, p) => s + p.amount, 0)
  const pendingAmount = accounts.reduce((s, a) => s + Math.max(0, a.totalPendingAmount), 0)
  const overdueAmount = accounts.reduce((s, a) => s + Math.max(0, a.totalOverdueAmount), 0)
  const assigned = accounts.reduce((s, a) => s + a.totalFeeAssigned, 0)
  const collectionRate = assigned ? Math.round((totalRevenue / assigned) * 10000) / 100 : 0

  const monthlyMap = new Map<string, number>()
  for (const p of payments) {
    const key = `${p.paymentDate.getFullYear()}-${String(p.paymentDate.getMonth() + 1).padStart(2, "0")}`
    monthlyMap.set(key, (monthlyMap.get(key) || 0) + p.amount)
  }
  const monthlyRevenue = Array.from(monthlyMap.entries()).map(([month, revenue]) => ({ month, revenue }))

  const methodMap = new Map<string, { method: string; count: number; amount: number }>()
  for (const p of payments) {
    const m = methodMap.get(p.paymentMethod) || { method: p.paymentMethod, count: 0, amount: 0 }
    m.count += 1
    m.amount += p.amount
    methodMap.set(p.paymentMethod, m)
  }
  const paymentMethods = Array.from(methodMap.values())

  // simple distribution by category across all accounts
  const distMap = new Map<string, number>()
  for (const a of accounts) {
    for (const fs of a.feeStructures) {
      distMap.set(fs.category, (distMap.get(fs.category) || 0) + fs.amount)
    }
  }
  const palette = ["#2563eb", "#059669", "#f59e0b", "#10b981", "#ef4444", "#6366f1"]
  const feeDistribution = Array.from(distMap.entries()).map(([name, value], i) => ({
    name,
    value,
    color: palette[i % palette.length],
  }))

  res.json({
    totalRevenue,
    pendingAmount,
    overdueAmount,
    collectionRate,
    monthlyRevenue,
    feeDistribution,
    paymentMethods,
  })
})

// Outstanding fees
export const outstandingFees = asyncHandler(async (req, res) => {
  const tenantId = toTenant(req)
  const { classId, status, page = "1", limit = "20" } = req.query as Record<string, string>
  // classId could be used to filter students via an external Student model; placeholder here.

  const q: any = { tenantId }
  const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
  const [accounts, total] = await Promise.all([
    FeeAccountModel.find(q).skip(skip).limit(Number.parseInt(limit)).lean(),
    FeeAccountModel.countDocuments(q),
  ])

  const transform = accounts.map((a) => {
    const fees = a.feeStructures
      .filter((f) => (status ? (status === "overdue" ? f.status === "overdue" : f.status !== "paid") : true))
      .map((f) => ({
        id: f.id,
        type: f.category,
        amount: f.amount,
        dueDate: f.dueDate,
        status: f.status,
      }))
    const overdueAmount = a.feeStructures.filter((f) => f.status === "overdue").reduce((s, f) => s + f.pendingAmount, 0)
    return {
      studentId: a.studentId,
      studentName: a.studentId, // replace with join from Student model if needed
      class: "",
      totalOutstanding: a.totalPendingAmount + a.totalOverdueAmount,
      overdueAmount,
      lastPaymentDate: a.lastPaymentDate,
      fees,
    }
  })

  res.json({
    fees: transform,
    total,
    page: Number.parseInt(page),
    totalPages: Math.ceil(total / Number.parseInt(limit)),
  })
})
