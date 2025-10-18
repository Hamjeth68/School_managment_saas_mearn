export interface CreateTenantRequest {
  name: string
  slug: string
  domain: string
  planId: string
  region: string
  contact: {
    name: string
    email: string
    phone: string
  }
  billing: {
    email: string
    address: {
      line1: string
      line2?: string
      city: string
      state: string
      postalCode: string
      country: string
    }
  }
}

export interface UpdateTenantRequest {
  name?: string
  status?: "active" | "inactive" | "suspended"
  settings?: {
    timezone?: string
    language?: string
    currency?: string
    features?: {
      sms?: boolean
      email?: boolean
      analytics?: boolean
      api?: boolean
    }
  }
  contact?: {
    name?: string
    email?: string
    phone?: string
  }
  billing?: {
    email?: string
    address?: {
      line1?: string
      line2?: string
      city?: string
      state?: string
      postalCode?: string
      country?: string
    }
  }
}

export interface ImpersonateRequest {
  reason: string
  duration?: number
}

export interface ChangePlanRequest {
  planId: string
  prorated: boolean
}

export interface BulkOperationRequest {
  action: "suspend" | "resume" | "change_plan" | "delete"
  tenantIds: string[]
  data?: Record<string, any>
}

export interface CreateUserRequest {
  name: string
  email: string
  role: "admin" | "teacher" | "student" | "parent"
  permissions?: string[]
}

export interface UpdateUserRequest {
  name?: string
  role?: "admin" | "teacher" | "student" | "parent"
  status?: "active" | "inactive"
  permissions?: string[]
}

export interface WebhookRetryRequest {
  deliveryId: string
}

export interface ExportRequest {
  format: "csv" | "xlsx" | "json"
  filters?: Record<string, any>
}
