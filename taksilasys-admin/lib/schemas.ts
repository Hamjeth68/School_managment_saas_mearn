import { z } from "zod"

export const tenantSchema = z.object({
  name: z.string().min(1, "Name is required"),
  subdomain: z
    .string()
    .min(1, "Subdomain is required")
    .regex(/^[a-z0-9-]+$/, "Invalid subdomain format"),
  customDomain: z.string().optional(),
  plan: z.enum(["starter", "professional", "enterprise"]),
  ownerId: z.string().min(1, "Owner is required"),
})

export const userSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(1, "Name is required"),
  role: z.enum(["owner", "admin", "teacher", "student"]),
})

export const webhookEndpointSchema = z.object({
  url: z.string().url("Invalid URL"),
  events: z.array(z.string()).min(1, "At least one event is required"),
})

export const planChangeSchema = z.object({
  planId: z.enum(["starter", "professional", "enterprise"]),
  prorationBehavior: z.enum(["create_prorations", "none"]).default("create_prorations"),
})

export const impersonateSchema = z.object({
  reason: z.string().min(10, "Reason must be at least 10 characters"),
})

export const auditFilterSchema = z.object({
  actor: z.string().optional(),
  action: z.string().optional(),
  resource: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
})
