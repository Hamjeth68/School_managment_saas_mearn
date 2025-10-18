/**
 * Production Backend API Client
 * Connects exclusively to real-time backend server
 * No mock fallbacks - production ready
 */

// Backend URL configuration
const BACKEND_URLS = [
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  'http://localhost:5000',
  'http://127.0.0.1:5000'
]

const API_BASE_URL = BACKEND_URLS[0]

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  status: number
}

export interface PaginatedResponse<T> {
  schools?: T[]
  logs?: T[]
  items?: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface LoginCredentials {
  loginId: string
  password: string
  tenantId?: string
}

export interface AuthResponse {
  user: {
    id: string
    role: string
    email: string
    firstName?: string
    lastName?: string
    tenantId: string
    loginId?: string
    permissions?: string[]
  }
  token?: string
  expiresAt?: string
}

export interface DashboardKPIs {
  // Revenue metrics
  mrr: number
  arr?: number
  
  // Tenant metrics
  totalSchools: number
  activeSchools: number
  newSchoolsLast30Days: number
  
  // User metrics
  totalUsers: number
  activeUsers: number
  adminUsers: number
  teacherUsers: number
  studentUsers: number
  parentUsers: number
  
  // Subscription breakdown
  subscriptionBreakdown: {
    basic: number
    standard: number
    premium: number
  }
  
  // System metrics
  systemHealth: {
    uptime: number
    apiLatency: number
    dbLatency: number
    errorRate: number
  }
  
  // Growth metrics
  monthlyGrowthRate: number
  churnRate: number
  arpu: number
}

export interface School {
  id: string
  tenantId: string
  name: string
  displayName: string
  description?: string
  contactInfo: {
    email: string
    phone: string
    website?: string
    address?: string
  }
  subscription: {
    plan: 'basic' | 'standard' | 'premium'
    status: 'active' | 'inactive' | 'suspended' | 'trial'
    startDate: string
    endDate?: string
    maxStudents: number
    maxTeachers: number
    features?: string[]
  }
  isActive: boolean
  createdAt: string
  updatedAt?: string
  settings: {
    timezone: string
    currency: string
    language: string
    dateFormat?: string
    academicYearStart?: string
    weekStartsOn?: 'Monday' | 'Sunday'
  }
  stats?: {
    admins: number
    teachers: number
    students: number
    parents: number
    totalUsers: number
  }
}

export interface CreateSchoolRequest {
  schoolName: string
  displayName: string
  address?: string
  contactEmail: string
  contactPhone?: string
  domain?: string
  subscriptionPlan?: 'basic' | 'standard' | 'premium'
  adminDetails: {
    firstName: string
    lastName: string
    email: string
    password: string
    phone?: string
    address?: string
  }
}

export interface RevenueAnalytics {
  month: string
  date: string
  revenue: number
  newRevenue?: number
  churnRevenue?: number
}

export interface ActivityLogItem {
  id: string
  title: string
  description: string
  type: string
  severity: 'info' | 'warning' | 'error' | 'success'
  timestamp: string
  tenantId?: string
  userId?: string
  metadata?: Record<string, any>
}

export interface UserEngagementData {
  dailyActiveUsers: Array<{
    _id: string
    activeUsers: number
  }>
  sessionData: Array<{
    _id: string
    avgSessionDuration: number
    avgActionsPerSession: number
    totalSessions: number
  }>
  topActions: Array<{
    _id: string
    count: number
  }>
}

class BackendApiClient {
  private baseURL: string
  private defaultHeaders: HeadersInit

  constructor() {
    this.baseURL = API_BASE_URL
    this.defaultHeaders = {
      'Content-Type': 'application/json'
    }
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000) // 30s timeout

    // Get token from localStorage if available
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null
    
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers: {
          ...this.defaultHeaders,
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
          ...options.headers,
        },
        credentials: 'include', // Important for session cookies
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      const contentType = response.headers.get('content-type')
      let data: any

      if (contentType && contentType.includes('application/json')) {
        data = await response.json()
      } else {
        data = await response.text()
      }

      if (!response.ok) {
        return {
          success: false,
          error: data?.error || data?.message || `HTTP ${response.status}: ${response.statusText}`,
          status: response.status,
          field: data?.field // Include field information for form validation
        }
      }

      // Handle different response formats
      if (data && typeof data === 'object' && 'success' in data) {
        return {
          success: data.success,
          data: data.data,
          error: data.error,
          message: data.message,
          status: response.status
        }
      }

      return {
        success: true,
        data,
        status: response.status
      }

    } catch (error) {
      clearTimeout(timeoutId)
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return {
            success: false,
            error: 'Request timeout - server took too long to respond',
            status: 408
          }
        }
        
        return {
          success: false,
          error: error.message,
          status: 0
        }
      }
      
      return {
        success: false,
        error: 'An unexpected error occurred',
        status: 0
      }
    }
  }

  // Health Check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.request('/health')
      return response.success
    } catch {
      return false
    }
  }

  // Authentication Methods
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/api/session/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  }

  async logout(): Promise<ApiResponse<void>> {
    return this.request<void>('/api/session/logout', {
      method: 'POST'
    })
  }

  async getCurrentUser(): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/api/session/me')
  }

  // Dashboard & Analytics Methods
  async getDashboardKPIs(): Promise<ApiResponse<DashboardKPIs>> {
    return this.request<DashboardKPIs>('/api/saas/dashboard/kpis')
  }

  async getPlatformStats(): Promise<ApiResponse<any>> {
    return this.request('/api/saas/dashboard/stats')
  }

  async getRevenueAnalytics(params?: {
    period?: string
    months?: number
  }): Promise<ApiResponse<RevenueAnalytics[]>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request<RevenueAnalytics[]>(`/api/saas/analytics/revenue?${queryParams}`)
  }

  async getActivityLogs(params?: {
    page?: number
    limit?: number
    tenantId?: string
    severity?: string
  }): Promise<ApiResponse<PaginatedResponse<ActivityLogItem>>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request<PaginatedResponse<ActivityLogItem>>(`/api/saas/analytics/activity?${queryParams}`)
  }

  async getUserEngagementAnalytics(params?: {
    days?: number
    tenantId?: string
  }): Promise<ApiResponse<any>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/analytics/engagement?${queryParams}`)
  }

  // School Management Methods
  async getSchools(params?: {
    page?: number
    limit?: number
    search?: string
    status?: string
    plan?: string
  }): Promise<ApiResponse<PaginatedResponse<School>>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request<PaginatedResponse<School>>(`/api/saas/schools?${queryParams}`)
  }

  async getSchool(schoolId: string): Promise<ApiResponse<School>> {
    return this.request<School>(`/api/saas/schools/${schoolId}`)
  }

  async createSchool(schoolData: CreateSchoolRequest): Promise<ApiResponse<{
    school: School
    admin: any
    message: string
  }>> {
    return this.request('/api/saas/schools', {
      method: 'POST',
      body: JSON.stringify(schoolData)
    })
  }

  async updateSchool(schoolId: string, data: Partial<School>): Promise<ApiResponse<{
    message: string
    school: School
  }>> {
    return this.request(`/api/saas/schools/${schoolId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async bulkUpdateSchools(
    schoolIds: string[],
    operation: 'activate' | 'suspend' | 'changePlan' | 'delete',
    data?: { plan?: string }
  ): Promise<ApiResponse<{
    message: string
    modifiedCount: number
    matchedCount: number
  }>> {
    return this.request('/api/saas/schools/bulk', {
      method: 'POST',
      body: JSON.stringify({ schoolIds, operation, data })
    })
  }

  async exportSchools(params?: {
    format?: 'csv' | 'json'
    status?: string
    plan?: string
  }): Promise<ApiResponse<any>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/saas/schools/export?${queryParams}`)
  }

  // Account Management
  async updateLoginId(data: {
    newLoginId: string
    currentPassword: string
  }): Promise<ApiResponse<{ message: string; newLoginId: string }>> {
    return this.request('/api/saas/account/login-id', {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async updatePassword(data: {
    currentPassword: string
    newPassword: string
  }): Promise<ApiResponse<{ message: string }>> {
    return this.request('/api/saas/account/password', {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  // Connection Testing
  async testConnection(): Promise<{ available: boolean; latency?: number; error?: string }> {
    const startTime = Date.now()
    
    try {
      const isHealthy = await this.healthCheck()
      const latency = Date.now() - startTime
      
      return {
        available: isHealthy,
        latency: isHealthy ? latency : undefined,
        error: isHealthy ? undefined : 'Health check failed'
      }
    } catch (error) {
      const latency = Date.now() - startTime
      return {
        available: false,
        latency,
        error: error instanceof Error ? error.message : 'Connection failed'
      }
    }
  }

  // Delete School
  async deleteSchool(schoolId: string): Promise<ApiResponse<{ message: string }>> {
    return this.request(`/api/saas/schools/${schoolId}`, {
      method: 'DELETE'
    })
  }

  // User Management Methods
  async getUsersByTenant(tenantId: string): Promise<ApiResponse<any[]>> {
    return this.request(`/api/user-management/tenant/${tenantId}`)
  }

  async getUserStatistics(tenantId: string): Promise<ApiResponse<any>> {
    return this.request(`/api/user-management/tenant/${tenantId}/statistics`)
  }

  async resetUserPassword(userId: string): Promise<ApiResponse<{ message: string }>> {
    return this.request(`/api/user-management/${userId}/reset-password`, {
      method: 'POST'
    })
  }

  async updateUser(userId: string, role: string, data: any): Promise<ApiResponse<any>> {
    return this.request(`/api/user-management/${userId}?role=${role}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async deleteUser(userId: string, role: string, permanent = false): Promise<ApiResponse<{ message: string }>> {
    return this.request(`/api/user-management/${userId}?role=${role}`, {
      method: 'DELETE',
      body: JSON.stringify({ permanent })
    })
  }
  
  async bulkUpdateUsers(userIds: Array<{ id: string; role: string }>, operation: 'activate' | 'deactivate' | 'delete', data?: any): Promise<ApiResponse<{ message: string }>> {
    return this.request('/api/user-management/bulk', {
      method: 'POST',
      body: JSON.stringify({
        userIds,
        operation,
        data
      })
    })
  }

  // Billing Methods
  async getSubscription(tenantId: string): Promise<ApiResponse<any>> {
    return this.request(`/api/billing/subscriptions/${tenantId}`)
  }

  async getInvoices(tenantId: string): Promise<ApiResponse<any[]>> {
    return this.request(`/api/billing/invoices/${tenantId}`)
  }

  async getPayments(tenantId: string): Promise<ApiResponse<any[]>> {
    return this.request(`/api/billing/payments/${tenantId}`)
  }

  async downloadInvoice(invoiceId: string): Promise<ApiResponse<Blob>> {
    return this.request(`/api/billing/invoices/${invoiceId}/download`, {
      method: 'GET'
    })
  }
}

// Export singleton instance
export const backendApi = new BackendApiClient()

// Export types for use in components
export type { 
  ApiResponse,
  PaginatedResponse,
  LoginCredentials,
  AuthResponse,
  DashboardKPIs,
  School,
  CreateSchoolRequest,
  RevenueAnalytics,
  ActivityLogItem,
  UserEngagementData
}

// Error handling utility
export const handleApiError = (response: ApiResponse<any>): string => {
  if (response.error) return response.error
  
  // Handle specific HTTP status codes
  switch (response.status) {
    case 400:
      return 'Bad request - please check your input'
    case 401:
      return 'Unauthorized - please log in again'
    case 403:
      return 'Forbidden - you do not have permission'
    case 404:
      return 'Resource not found'
    case 409:
      return 'Conflict - this resource already exists (duplicate school name, email, or domain)'
    case 422:
      return 'Validation error - please check your input'
    case 429:
      return 'Too many requests - please try again later'
    case 500:
      return 'Server error - please try again later'
    case 502:
      return 'Bad gateway - service temporarily unavailable'
    case 503:
      return 'Service unavailable - please try again later'
    default:
      if (response.status >= 400) return `HTTP ${response.status} Error`
      return 'An unexpected error occurred'
  }
}

// Authentication utilities
export const authUtils = {
  isAuthenticated: async (): Promise<boolean> => {
    try {
      const response = await backendApi.getCurrentUser()
      return response.success && response.data?.user?.role === 'saas_owner'
    } catch {
      return false
    }
  },
  
  requireSaasOwner: async (): Promise<boolean> => {
    const response = await backendApi.getCurrentUser()
    return response.success && response.data?.user?.role === 'saas_owner'
  }
}