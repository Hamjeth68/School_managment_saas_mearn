import { z } from "zod"

export const loginSchema = z.object({
  loginId: z.string().min(3), // was z.string().email()
  password: z.string().min(6),
  tenantId: z.string().optional(),
})

export type LoginDTO = z.infer<typeof loginSchema>

export const forgotPasswordSchema = z.object({
  loginId: z.string().email(),
  tenantId: z.string().optional(),
})

export type ForgotPasswordDTO = z.infer<typeof forgotPasswordSchema>

export const validateLoginIdSchema = z.object({
  loginId: z.string().email(),
  tenantId: z.string().optional(),
})
