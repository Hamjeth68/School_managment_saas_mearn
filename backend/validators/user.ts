import { z } from "zod"

export const registerUserSchema = z.object({
  tenantId: z.string().min(1).optional(),
  username: z.string().min(3), // can be email or username
  password: z.string().min(6),
  role: z.enum(["teacher", "student", "parent"]),
  // IDs required to bind the account to the domain model
  teacherId: z.string().min(1).optional(),
  studentId: z.string().min(1).optional(),
  parentId: z.string().min(1).optional(),
})

export const createSchoolAdminSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8),
  schoolName: z.string().min(1),
  schoolInfo: z.object({
    address: z.object({
      street: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      zipCode: z.string().optional(),
      country: z.string().optional(),
    }).optional(),
  }).optional(),
})

export const createTeacherSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8),
  employeeId: z.string().min(1),
  department: z.string().optional(),
  subjects: z.array(z.string()).optional(),
})

export const createParentSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  password: z.string().min(8),
  relationship: z.enum(["father", "mother", "guardian"]),
  studentIds: z.array(z.string()).optional(),
})

export const createSaasOwnerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8),
})

export type RegisterUserDTO = z.infer<typeof registerUserSchema>
export type CreateSchoolAdminDTO = z.infer<typeof createSchoolAdminSchema>
export type CreateTeacherDTO = z.infer<typeof createTeacherSchema>
export type CreateParentDTO = z.infer<typeof createParentSchema>
export type CreateSaasOwnerDTO = z.infer<typeof createSaasOwnerSchema>
