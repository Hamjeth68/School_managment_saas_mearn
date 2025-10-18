import type React from "react"
export interface Tenant {
  id: string
  name: string
  slug: string
  domain: string
  customDomain?: string | null
  status: "active" | "inactive" | "suspended" | "trial"
  plan: string
  region: string
  createdAt: string
  updatedAt: string
  lastActiveAt: string
  settings: {
    timezone: string
    language: string
    currency: string
    features: {
      sms: boolean
      email: boolean
      analytics: boolean
      api: boolean
    }
  }
  subscription: {
    id: string
    planId: string
    status: "active" | "inactive" | "trialing" | "past_due" | "canceled"
    currentPeriodStart: string
    currentPeriodEnd: string
    cancelAtPeriodEnd: boolean
  }
  usage: {
    students: number
    teachers: number
    storage: number
    apiCalls: number
    sms: number
  }
  limits: {
    students: number
    teachers: number
    storage: number
    apiCalls: number
    sms: number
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
  contact: {
    name: string
    email: string
    phone: string
  }
}

export interface User {
  id: string
  tenantId: string
  name: string
  email: string
  role: "owner" | "admin" | "teacher" | "student" | "parent"
  status: "active" | "inactive" | "pending"
  avatar?: string | null
  lastLoginAt?: string | null
  createdAt: string
  updatedAt: string
  permissions: string[]
  mfaEnabled: boolean
}

export interface Plan {
  id: string
  name: string
  description: string
  price: number
  currency: string
  interval: "month" | "year"
  features: string[]
  limits: {
    students: number
    teachers: number
    storage: number
    apiCalls: number
  }
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Invoice {
  id: string
  tenantId: string
  number: string
  status: "draft" | "open" | "paid" | "void" | "uncollectible"
  amount: number
  currency: string
  dueDate: string
  paidAt?: string | null
  createdAt: string
  items: {
    description: string
    quantity: number
    unitPrice: number
    amount: number
  }[]
  downloadUrl: string
}

export interface UsageMetrics {
  tenantId: string
  date: string
  students: number
  teachers: number
  storage: number
  apiCalls: number
  sms: number
}

export interface WebhookDelivery {
  id: string
  tenantId: string
  url: string
  event: string
  status: "pending" | "success" | "failed"
  statusCode?: number | null
  attempts: number
  nextRetryAt?: string | null
  createdAt: string
  deliveredAt?: string | null
  payload: Record<string, any>
  response?: {
    status: number
    body: string
  } | null
}

export interface AuditLog {
  id: string
  tenantId: string
  userId: string
  action: string
  resource: string
  resourceId: string
  details: Record<string, any>
  createdAt: string
}

export interface DashboardKPIs {
  mrr: number
  arr: number
  activeTenants: number
  totalTenants: number
  churnRate: number
  arpu: number
  dau: number
  mau: number
  smsCredits: number
  storageUsedTB: number
  failedWebhooksRate: number
  systemHealth?: {
    uptime: number
    apiLatency: number
    dbLatency: number
    errorRate: number
  }
}



export interface ActivityItem {
  id: string
  type: string
  title: string
  description: string
  timestamp: string
  severity: "info" | "warning" | "error" | "success"
  metadata: Record<string, any>
}

export interface SystemAlert {
  id: string
  type: "info" | "warning" | "error"
  severity: "critical" | "warning" | "info"
  title: string
  message: string
  createdAt: string
  acknowledged: boolean
  resolved: boolean
  metadata: Record<string, any>
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    message: string
    code?: string
  }
}

export interface PaginatedResponse<T> {
  items: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: any, item: T) => React.ReactNode
  className?: string
}

export interface FilterOption {
  label: string
  value: string
  count?: number
}

export interface BulkAction {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  variant?: "default" | "destructive"
  requiresConfirmation?: boolean
}
