import { z } from "zod"

// Base schemas
export const paginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(10),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
})

export const searchSchema = z.object({
  q: z.string().optional(),
  filters: z.record(z.any()).optional(),
})

// Tenant schemas
export const tenantSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  subdomain: z
    .string()
    .min(3, "Subdomain must be at least 3 characters")
    .max(50, "Subdomain too long")
    .regex(/^[a-z0-9-]+$/, "Invalid subdomain format")
    .refine((val) => !val.startsWith("-") && !val.endsWith("-"), "Subdomain cannot start or end with hyphen"),
  customDomain: z
    .string()
    .regex(/^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/, "Invalid domain format")
    .optional(),
  plan: z.enum(["starter", "professional", "enterprise", "custom"]),
  ownerEmail: z.string().email("Invalid email address"),
  ownerName: z.string().min(1, "Owner name is required"),
  settings: z
    .object({
      theme: z.string().default("blue"),
      dataResidency: z.enum(["india", "singapore", "us", "eu", "australia"]).default("india"),
      slaLevel: z.enum(["standard", "premium", "enterprise"]).default("standard"),
      customBranding: z
        .object({
          logo: z.string().url().optional(),
          primaryColor: z
            .string()
            .regex(/^#[0-9A-F]{6}$/i)
            .optional(),
          secondaryColor: z
            .string()
            .regex(/^#[0-9A-F]{6}$/i)
            .optional(),
        })
        .optional(),
      features: z
        .object({
          ssoEnabled: z.boolean().default(false),
          mfaRequired: z.boolean().default(false),
          auditLogsRetention: z.number().min(30).max(2555).default(365),
          webhooksEnabled: z.boolean().default(true),
        })
        .optional(),
      limits: z
        .object({
          maxUsers: z.number().min(1).default(100),
          maxStorage: z.number().min(1).default(50),
          maxApiCalls: z.number().min(1000).default(10000),
          maxSmsPerMonth: z.number().min(0).default(1000),
        })
        .optional(),
    })
    .optional(),
})

export const updateTenantSchema = tenantSchema.partial().omit({ ownerEmail: true, ownerName: true })

export const tenantFiltersSchema = z.object({
  search: z.string().optional(),
  plan: z.enum(["starter", "professional", "enterprise", "custom"]).optional(),
  status: z.enum(["active", "suspended", "trial", "cancelled", "pending"]).optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
  tags: z.array(z.string()).optional(),
})

// User schemas
export const userSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  role: z.enum(["owner", "admin", "teacher", "student", "parent"]),
  avatar: z.string().url().optional(),
  permissions: z.array(z.string()).optional(),
})

export const updateUserSchema = userSchema.partial()

export const userFiltersSchema = z.object({
  search: z.string().optional(),
  role: z.enum(["owner", "admin", "teacher", "student", "parent"]).optional(),
  status: z.enum(["active", "inactive", "pending", "suspended"]).optional(),
  mfaEnabled: z.boolean().optional(),
  lastLoginFrom: z.string().datetime().optional(),
  lastLoginTo: z.string().datetime().optional(),
})

// Webhook schemas
export const webhookEndpointSchema = z.object({
  url: z.string().url("Invalid URL"),
  events: z.array(z.string()).min(1, "At least one event is required"),
  secret: z.string().min(32, "Secret must be at least 32 characters").optional(),
})

export const webhookDeliverySchema = z.object({
  endpointId: z.string(),
  event: z.string(),
  payload: z.any(),
  retryCount: z.number().min(0).max(5).default(0),
})

// Billing schemas
export const planChangeSchema = z.object({
  planId: z.enum(["starter", "professional", "enterprise", "custom"]),
  prorationBehavior: z.enum(["create_prorations", "none"]).default("create_prorations"),
  effectiveDate: z.string().datetime().optional(),
})

export const invoiceSchema = z.object({
  tenantId: z.string(),
  subscriptionId: z.string(),
  amount: z.number().min(0),
  currency: z.string().length(3),
  dueDate: z.string().datetime(),
  items: z.array(
    z.object({
      description: z.string(),
      quantity: z.number().min(1),
      unitAmount: z.number().min(0),
      amount: z.number().min(0),
      type: z.enum(["subscription", "usage", "addon", "tax"]),
    }),
  ),
})

// Feature flag schemas
export const featureFlagSchema = z.object({
  name: z.string().min(1, "Name is required"),
  key: z
    .string()
    .min(1, "Key is required")
    .regex(/^[a-z0-9_-]+$/, "Invalid key format"),
  description: z.string().optional(),
  type: z.enum(["boolean", "string", "number", "json"]).default("boolean"),
  defaultValue: z.any(),
  rolloutPercentage: z.number().min(0).max(100).default(0),
  variations: z
    .array(
      z.object({
        name: z.string(),
        value: z.any(),
        description: z.string().optional(),
      }),
    )
    .optional(),
  targeting: z
    .object({
      segments: z.array(z.string()).optional(),
      rules: z
        .array(
          z.object({
            conditions: z.array(
              z.object({
                attribute: z.string(),
                operator: z.enum(["equals", "not_equals", "contains", "not_contains", "in", "not_in"]),
                value: z.any(),
              }),
            ),
            variation: z.string(),
            rolloutPercentage: z.number().min(0).max(100),
          }),
        )
        .optional(),
    })
    .optional(),
})

// Security schemas
export const impersonateSchema = z.object({
  reason: z.string().min(10, "Reason must be at least 10 characters").max(500, "Reason too long"),
  duration: z.number().min(300).max(3600).default(1800), // 5 minutes to 1 hour
})

export const securityEventSchema = z.object({
  type: z.enum(["login_attempt", "mfa_challenge", "password_change", "suspicious_activity"]),
  severity: z.enum(["low", "medium", "high", "critical"]),
  tenantId: z.string().optional(),
  userId: z.string().optional(),
  ipAddress: z.string().ip(),
  userAgent: z.string(),
  details: z.record(z.any()),
})

// Audit log schemas
export const auditFilterSchema = z.object({
  actor: z.string().optional(),
  action: z.string().optional(),
  resource: z.string().optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
  ipAddress: z.string().ip().optional(),
})

// Automation schemas
export const automationRuleSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  trigger: z.object({
    type: z.enum(["event", "schedule", "webhook"]),
    config: z.record(z.any()),
  }),
  conditions: z.array(
    z.object({
      field: z.string(),
      operator: z.enum(["equals", "not_equals", "greater_than", "less_than", "contains"]),
      value: z.any(),
    }),
  ),
  actions: z.array(
    z.object({
      type: z.enum(["email", "webhook", "update_field", "create_task"]),
      config: z.record(z.any()),
    }),
  ),
})

// Template schemas
export const tenantTemplateSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  type: z.enum(["cbse", "icse", "state_board", "international", "custom"]),
  config: z.object({
    defaultSettings: z.record(z.any()),
    defaultUsers: z.array(z.record(z.any())),
    defaultContent: z.array(z.any()),
    customizations: z.record(z.any()),
  }),
})

// Bulk operation schemas
export const bulkOperationSchema = z.object({
  operation: z.enum(["create", "update", "delete"]),
  items: z.array(z.any()),
  options: z.record(z.any()).optional(),
})

// Export validation functions
export const validateTenant = (data: unknown) => tenantSchema.parse(data)
export const validateUser = (data: unknown) => userSchema.parse(data)
export const validateWebhookEndpoint = (data: unknown) => webhookEndpointSchema.parse(data)
export const validatePlanChange = (data: unknown) => planChangeSchema.parse(data)
export const validateImpersonation = (data: unknown) => impersonateSchema.parse(data)
export const validateFeatureFlag = (data: unknown) => featureFlagSchema.parse(data)
export const validateAutomationRule = (data: unknown) => automationRuleSchema.parse(data)
export const validateTenantTemplate = (data: unknown) => tenantTemplateSchema.parse(data)

// Form schemas for React Hook Form
export type TenantFormData = z.infer<typeof tenantSchema>
export type UpdateTenantFormData = z.infer<typeof updateTenantSchema>
export type UserFormData = z.infer<typeof userSchema>
export type WebhookEndpointFormData = z.infer<typeof webhookEndpointSchema>
export type PlanChangeFormData = z.infer<typeof planChangeSchema>
export type ImpersonationFormData = z.infer<typeof impersonateSchema>
export type FeatureFlagFormData = z.infer<typeof featureFlagSchema>
export type AutomationRuleFormData = z.infer<typeof automationRuleSchema>
export type TenantTemplateFormData = z.infer<typeof tenantTemplateSchema>
