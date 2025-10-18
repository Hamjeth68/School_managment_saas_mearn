import { z } from "zod"

export const feeComponentSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  amount: z.number().nonnegative(),
  frequency: z.enum(["one-time", "monthly", "term"]).default("one-time"),
  taxPercentage: z.number().min(0).max(100).optional(),
  accountHead: z.string().optional(),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
})

export const feeTemplateSchema = z.object({
  name: z.string().min(1),
  academicYear: z.string().min(1),
  applicableGrades: z.array(z.string()),
  components: z.array(
    z.object({
      componentId: z.string(),
      amountOverride: z.number().nonnegative().optional(),
      dueDayOfMonth: z.number().min(1).max(31).optional(),
      dueDate: z.coerce.date().optional(),
    }),
  ),
  rules: z
    .array(
      z.object({
        condition: z.string(),
        adjustments: z.array(z.object({ type: z.enum(["percentage", "fixed"]), value: z.number() })),
      }),
    )
    .optional(),
  isActive: z.boolean().optional(),
})

export const feeAccountCreateSchema = z.object({
  studentId: z.string().min(1),
  academicYear: z.string().min(1),
  totalFeeAssigned: z.number().nonnegative(),
  feeStructures: z.array(
    z.object({
      id: z.string(),
      category: z.string(),
      componentId: z.string().optional(),
      amount: z.number().nonnegative(),
      dueDate: z.coerce.date(),
    }),
  ),
})

export const paymentCreateSchema = z.object({
  studentId: z.string().min(1),
  feeStructureIds: z.array(z.string()).default([]),
  amount: z.number().positive(),
  currency: z.string().default("INR"),
  paymentMethod: z.enum(["cash", "card", "upi", "bank-transfer", "online"]),
  transactionId: z.string().optional(),
  paymentDate: z.coerce.date().optional(),
  meta: z.record(z.any()).optional(),
})

export const discountSchema = z.object({
  studentId: z.string().optional(),
  type: z.enum(["percentage", "fixed_amount"]),
  value: z.number().positive(),
  reason: z.string(),
  applicableComponents: z.array(z.string()).default([]),
  validFrom: z.coerce.date(),
  validTo: z.coerce.date(),
  approvedBy: z.string(),
  approvedAt: z.coerce.date(),
  status: z.enum(["active", "inactive", "expired"]).default("active"),
})

export const lateFeeCalculateSchema = z.object({
  studentId: z.string(),
})

export const feeCollectionSchema = z.object({
  name: z.string().min(1),
  periodFrom: z.coerce.date(),
  periodTo: z.coerce.date(),
  status: z.enum(["open", "closed"]).optional(),
})

export const feeReportGenerateSchema = z.object({
  type: z.string(),
  filters: z.record(z.any()).default({}),
  format: z.enum(["pdf", "excel", "csv"]).default("pdf"),
})
