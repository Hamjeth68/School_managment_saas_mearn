/**
 * API Service Layer for Multi-tenant School Management SaaS
 * Connects frontend to the backend APIs with proper authentication and error handling
 */

// Base configuration with multiple backend URLs for failover
const BACKEND_URLS = [
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  'http://localhost:5000/api',
  'http://127.0.0.1:5000/api',
  'http://localhost:8000/api',
  'http://localhost:3001/api'
]

const API_BASE_URL = BACKEND_URLS[0]

// Types for API responses
export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
  status: number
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

// User role types
export type UserRole = 'saas_owner' | 'school_admin' | 'teacher' | 'parent' | 'student'

// Authentication types
export interface LoginCredentials {
  loginId: string
  password: string
  tenantId?: string
}

export interface User {
  id: string
  role: UserRole
  email: string
  firstName?: string
  lastName?: string
  tenantId: string
  schoolId?: string
  permissions?: string[]
}

export interface AuthResponse {
  user: User
  token?: string
  expiresAt?: string
}

// Tenant/School types
export interface School {
  id: string
  tenantId: string
  name: string
  displayName: string
  description?: string
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  contactInfo: {
    email: string
    phone: string
    website?: string
  }
  subscription: {
    plan: 'basic' | 'standard' | 'premium'
    status: 'active' | 'inactive' | 'suspended' | 'trial'
    startDate: string
    endDate?: string
    maxStudents: number
    maxTeachers: number
    features: string[]
  }
  settings: {
    timezone: string
    currency: string
    language: string
    academicYearStart: string
    weekStartsOn: 'Monday' | 'Sunday'
  }
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface CreateSchoolAdminRequest {
  firstName: string
  lastName: string
  email: string
  phone?: string
  password: string
  schoolName: string
  schoolInfo?: {
    address?: {
      street: string
      city: string
      state: string
      zipCode: string
      country: string
    }
  }
}

export interface CreateTeacherRequest {
  firstName: string
  lastName: string
  email: string
  phone?: string
  password: string
  employeeId: string
  department?: string
  subjects?: string[]
}

export interface CreateParentRequest {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  relationship: 'father' | 'mother' | 'guardian'
  studentIds?: string[]
}

// Analytics types
export interface DashboardKPIs {
  mrr: number
  arr: number
  activeTenants: number
  mau: number
  dau: number
  churnRate: number
  arpu: number
  smsCredits: number
  storageUsedTB: number
  systemHealth: {
    uptime: number
    apiLatency: number
    dbLatency: number
    errorRate: number
  }
  failedWebhooksRate: number
}

export interface RevenueData {
  date: string
  mrr: number
  arr: number
  newRevenue: number
  churnRevenue: number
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

// API Client class
class ApiClient {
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
    options: RequestInit = {},
    retryUrls: string[] = BACKEND_URLS
  ): Promise<ApiResponse<T>> {

    let lastError: any
    const token = this.getAuthToken()
    
    // Try each URL in sequence
    for (const baseUrl of retryUrls) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000) // 10s timeout
        
        const headers = {
          ...this.defaultHeaders,
          ...options.headers,
          ...(token && { Authorization: `Bearer ${token}` })
        }

        const response = await fetch(`${baseUrl}${endpoint}`, {
          ...options,
          headers,
          credentials: 'include',
          signal: controller.signal
        })
        
        clearTimeout(timeoutId)
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          return {
            data: undefined,
            status: response.status,
            error: errorData.error || errorData.message || `HTTP ${response.status}`
          }
        }

        const data = await response.json().catch(() => ({}))
        return {
          data,
          status: response.status,
          error: undefined
        }
      } catch (error) {
        lastError = error
        console.warn(`Failed to connect to ${baseUrl}: ${error instanceof Error ? error.message : 'Unknown error'}`)
        continue
      }
    }
    
    // All URLs failed, throw error
    console.error('All backend URLs failed')
    return {
      data: undefined,
      status: 503,
      error: 'Service temporarily unavailable - backend not accessible'
    }
  }



  private getAuthToken(): string | null {
    // In practice, you might want to get this from localStorage, cookies, or a state manager
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token') || null
    }
    return null
  }

  // Authentication methods
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/session/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  }

  async logout(): Promise<ApiResponse> {
    return this.request('/session/logout', {
      method: 'POST'
    })
  }

  async getCurrentUser(): Promise<ApiResponse<{ user: User }>> {
    return this.request<{ user: User }>('/session/me')
  }

  // SaaS Owner methods
  async createSchoolAdmin(data: CreateSchoolAdminRequest): Promise<ApiResponse<any>> {
    return this.request('/users/createSchoolAdmin', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // School Admin methods
  async createTeacher(data: CreateTeacherRequest): Promise<ApiResponse<any>> {
    return this.request('/users/createTeacher', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async createParent(data: CreateParentRequest): Promise<ApiResponse<any>> {
    return this.request('/users/createParent', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Tenant/School management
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
        if (value) queryParams.append(key, String(value))
      })
    }
    
    return this.request<PaginatedResponse<School>>(`/schools?${queryParams}`)
  }

  async getSchool(id: string): Promise<ApiResponse<School>> {
    return this.request<School>(`/schools/${id}`)
  }

  async updateSchool(id: string, data: Partial<School>): Promise<ApiResponse<School>> {
    return this.request<School>(`/schools/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async deleteSchool(id: string): Promise<ApiResponse> {
    return this.request(`/schools/${id}`, {
      method: 'DELETE'
    })
  }

  // User management
  async getUsers(params?: {
    tenantId?: string
    role?: UserRole
    page?: number
    limit?: number
    search?: string
  }): Promise<ApiResponse<PaginatedResponse<User>>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value))
      })
    }
    
    return this.request<PaginatedResponse<User>>(`/users?${queryParams}`)
  }

  async getUser(id: string): Promise<ApiResponse<User>> {
    return this.request<User>(`/users/${id}`)
  }

  async updateUser(id: string, data: Partial<User>): Promise<ApiResponse<User>> {
    return this.request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async deleteUser(id: string): Promise<ApiResponse> {
    return this.request(`/users/${id}`, {
      method: 'DELETE'
    })
  }

  // Analytics and dashboard
  async getDashboardKPIs(): Promise<ApiResponse<DashboardKPIs>> {
    return this.request<DashboardKPIs>('/analytics/dashboard/kpis')
  }

  async getRevenueData(params?: {
    period?: 'month' | 'quarter' | 'year'
    months?: number
  }): Promise<ApiResponse<RevenueData[]>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value))
      })
    }
    
    return this.request<RevenueData[]>(`/analytics/revenue?${queryParams}`)
  }

  async getActivityLogs(params?: {
    page?: number
    limit?: number
    tenantId?: string
    severity?: string
    type?: string
  }): Promise<ApiResponse<PaginatedResponse<ActivityLogItem>>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value))
      })
    }
    
    return this.request<PaginatedResponse<ActivityLogItem>>(`/analytics/activity?${queryParams}`)
  }

  // Impersonation (for SaaS Owner and School Admin)
  async impersonateUser(userId: string, reason: string): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/auth/impersonate', {
      method: 'POST',
      body: JSON.stringify({ userId, reason })
    })
  }

  async stopImpersonation(): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/auth/stop-impersonation', {
      method: 'POST'
    })
  }

  // Bulk operations
  async bulkUpdateSchools(
    schoolIds: string[], 
    operation: 'suspend' | 'activate' | 'delete',
    data?: any
  ): Promise<ApiResponse<any>> {
    return this.request('/schools/bulk', {
      method: 'PUT',
      body: JSON.stringify({ schoolIds, operation, data })
    })
  }

  // Export functionality
  async exportSchools(params?: {
    format: 'csv' | 'excel'
    filters?: Record<string, any>
  }): Promise<ApiResponse<{ downloadUrl: string }>> {
    return this.request('/schools/export', {
      method: 'POST',
      body: JSON.stringify(params)
    })
  }

  async exportUsers(params?: {
    format: 'csv' | 'excel'
    tenantId?: string
    role?: UserRole
  }): Promise<ApiResponse<{ downloadUrl: string }>> {
    return this.request('/users/export', {
      method: 'POST',
      body: JSON.stringify(params)
    })
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Utility functions for token management
export const authUtils = {
  setToken: (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token)
    }
  },
  
  getToken: () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token')
    }
    return null
  },
  
  removeToken: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
    }
  },
  
  isAuthenticated: () => {
    return !!authUtils.getToken()
  }
}

// Error handling utilities
export const handleApiError = (error: any): string => {
  if (typeof error === 'string') return error
  if (error?.error) return error.error
  if (error?.message) return error.message
  return 'An unexpected error occurred'
}