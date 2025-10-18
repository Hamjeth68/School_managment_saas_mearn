import { z } from "zod"

export const idParamSchema = z.object({ id: z.string().min(1) })
export const listQuerySchema = z.object({
  q: z.string().optional(),
  departmentId: z.string().optional(),
  positionId: z.string().optional(),
  status: z.enum(["active", "inactive", "on-leave", "terminated"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.string().optional(),
})

export const employeeCreateSchema = z.object({
  orgId: z.string().optional(),
  code: z.string().optional(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  departmentId: z.string().optional(),
  positionId: z.string().optional(),
  employmentType: z.enum(["full-time", "part-time", "contract", "intern"]).default("full-time"),
  status: z.enum(["active", "inactive", "on-leave", "terminated"]).default("active"),
  joinDate: z.coerce.date().optional(),
  salary: z.number().optional(),
  address: z
    .object({
      line1: z.string().optional(),
      line2: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postalCode: z.string().optional(),
    })
    .optional(),
  emergencyContacts: z.array(z.object({ name: z.string(), relation: z.string(), phone: z.string() })).optional(),
  bank: z
    .object({ accountName: z.string().optional(), accountNumber: z.string().optional(), ifsc: z.string().optional() })
    .optional(),
  meta: z.record(z.any()).optional(),
})

export const employeeUpdateSchema = employeeCreateSchema.partial()

export const leaveCreateSchema = z.object({
  orgId: z.string().optional(),
  employeeId: z.string().min(1),
  type: z.enum(["sick", "casual", "earned", "unpaid", "maternity", "paternity", "other"]),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  days: z.number().positive(),
  reason: z.string().optional(),
})

export const leaveActionSchema = z.object({
  approverId: z.string().min(1),
  action: z.enum(["approve", "reject"]),
})
