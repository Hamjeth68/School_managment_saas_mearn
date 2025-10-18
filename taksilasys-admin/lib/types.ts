export interface Tenant {
  id: string
  name: string
  subdomain: string
  customDomain?: string
  plan: "starter" | "professional" | "enterprise"
  status: "active" | "suspended" | "trial" | "cancelled"
  monthlyActiveUsers: number
  storageUsedGB: number
  storageQuotaGB: number
  createdAt: string
  updatedAt: string
  ownerId: string
  ownerEmail: string
  settings: {
    theme: string
    dataResidency: string
    slaLevel: "standard" | "premium" | "enterprise"
  }
}

export interface User {
  id: string
  email: string
  name: string
  role: "owner" | "admin" | "teacher" | "student"
  status: "active" | "inactive" | "pending"
  lastLoginAt?: string
  mfaEnabled: boolean
  tenantId: string
}

export interface Subscription {
  id: string
  tenantId: string
  planId: string
  status: "active" | "cancelled" | "past_due" | "trialing"
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  trialEnd?: string
  amount: number
  currency: string
}

export interface Invoice {
  id: string
  tenantId: string
  subscriptionId: string
  amount: number
  currency: string
  status: "paid" | "pending" | "failed" | "refunded"
  createdAt: string
  dueDate: string
  paidAt?: string
  items: InvoiceItem[]
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitAmount: number
  amount: number
}

export interface WebhookEndpoint {
  id: string
  tenantId: string
  url: string
  events: string[]
  status: "active" | "disabled"
  secret: string
  createdAt: string
}

export interface WebhookDelivery {
  id: string
  endpointId: string
  event: string
  status: "success" | "failed" | "pending"
  attempts: number
  lastAttemptAt: string
  nextRetryAt?: string
  payload: any
  response?: {
    status: number
    body: string
    headers: Record<string, string>
  }
}

export interface AuditLog {
  id: string
  tenantId: string
  actorId: string
  actorEmail: string
  action: string
  resource: string
  resourceId: string
  changes?: Record<string, { from: any; to: any }>
  metadata?: Record<string, any>
  createdAt: string
  ipAddress: string
  userAgent: string
}

export interface KPIData {
  mrr: number
  arr: number
  activeTenants: number
  dau: number
  mau: number
  churnRate: number
  arpu: number
  failedWebhooksRate: number
  smsCredits: number
  storageUsedTB: number
}

export interface RevenueData {
  date: string
  mrr: number
  arr: number
  newRevenue: number
  churnedRevenue: number
}

export interface UsageMetrics {
  tenantId: string
  date: string
  activeUsers: number
  storageGB: number
  apiCalls: number
  emailsSent: number
  smsSent: number
}
