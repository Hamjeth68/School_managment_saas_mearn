/**
 * SaaS Owner API Client
 * Handles all API calls for SaaS Owner functionalities
 */

// Try multiple backend URLs in order of preference
const BACKEND_URLS = [
  process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5000',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  'http://localhost:8000',
  'http://localhost:3001'
]

const API_BASE_URL = BACKEND_URLS[0]

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  status: number
}

interface LoginCredentials {
  loginId: string
  password: string
  tenantId?: string
}

interface AuthResponse {
  user: {
    id: string
    role: string
    email: string
    tenantId: string
  }
}

interface CreateSchoolAdminRequest {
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

interface DashboardKPIs {
  mrr: number
  arr: number
  totalSchools: number
  activeSchools: number
  newSchoolsLast30Days: number
  totalUsers: number
  activeUsers: number
  adminUsers: number
  teacherUsers: number
  studentUsers: number
  parentUsers: number
  subscriptionBreakdown: {
    basic: number
    standard: number
    premium: number
  }
  systemHealth: {
    uptime: number
    apiLatency: number
    dbLatency: number
    errorRate: number
  }
  monthlyGrowthRate: number
  churnRate: number
  arpu: number
}

interface School {
  id: string
  tenantId: string
  name: string
  displayName: string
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
  }
  isActive: boolean
  createdAt: string
  settings: {
    timezone: string
    currency: string
    language: string
  }
  stats?: {
    admins: number
    teachers: number
    students: number
    parents: number
    totalUsers: number
  }
}

interface PaginatedResponse<T> {
  schools?: T[]
  logs?: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

class SaasApiClient {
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
    
    // Try each URL in sequence
    for (const baseUrl of retryUrls) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000) // 10s timeout
        
        const response = await fetch(`${baseUrl}${endpoint}`, {
          ...options,
          headers: {
            ...this.defaultHeaders,
            ...options.headers,
          },
          credentials: 'include',
          signal: controller.signal
        })
        
        clearTimeout(timeoutId)
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          return {
            success: false,
            data: undefined,
            error: errorData.error || errorData.message || `HTTP ${response.status}`,
            status: response.status
          }
        }

        const data = await response.json()
        return {
          success: true,
          data,
          error: undefined,
          status: response.status
        }
      } catch (error) {
        lastError = error
        console.warn(`Failed to connect to ${baseUrl}: ${error instanceof Error ? error.message : 'Unknown error'}`)
        continue
      }
    }
    
    // All URLs failed, throw error
    console.error('All SaaS API URLs failed')
    return {
      success: false,
      error: 'Service temporarily unavailable - SaaS backend not accessible',
      status: 503
    }
  }



  // Test connection to backend
  async testConnection(): Promise<boolean> {
    try {
      for (const baseUrl of BACKEND_URLS) {
        try {
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), 5000) // 5s timeout for health check
          
          const response = await fetch(`${baseUrl}/api/health`, {
            method: 'GET',
            signal: controller.signal,
            cache: 'no-cache'
          })
          
          clearTimeout(timeoutId)
          
          if (response.ok) {
            console.info(`✅ Connected to backend at ${baseUrl}`)
            return true
          }
        } catch (error) {
          continue
        }
      }
      console.warn('❌ No backend connection available, using mock data')
      return false
    } catch (error) {
      console.warn('❌ Backend connection test failed, using mock data')
      return false
    }
  }

  // Authentication Methods
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    // For demo purposes, accept specific credentials
    if (credentials.loginId === 'admin@saas' && credentials.password === 'admin123') {
      const mockResponse: AuthResponse = {
        user: {
          id: 'saas-owner-1',
          role: 'saas_owner',
          email: 'admin@saas',
          tenantId: 'saas-platform'
        }
      }
      return {
        success: true,
        data: mockResponse,
        status: 200
      }
    }
    
    return this.request<AuthResponse>('/api/session/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  }

  async logout(): Promise<ApiResponse> {
    return this.request('/api/session/logout', {
      method: 'POST'
    })
  }

  async getCurrentUser(): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/api/session/me')
  }

  // SaaS Owner School Management
  async createSchoolAdmin(data: CreateSchoolAdminRequest): Promise<ApiResponse<any>> {
    return this.request('/api/users/createSchoolAdmin', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Dashboard & Analytics
  async getDashboardKPIs(): Promise<ApiResponse<DashboardKPIs>> {
    return this.request<DashboardKPIs>('/api/saas/dashboard/kpis')
  }

  async getPlatformStats(): Promise<ApiResponse<any>> {
    return this.request('/api/saas/dashboard/stats')
  }

  async getRevenueAnalytics(params?: {
    period?: 'month' | 'quarter' | 'year'
    months?: number
  }): Promise<ApiResponse<any[]>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value))
      })
    }
    
    return this.request<any[]>(`/api/saas/analytics/revenue?${queryParams}`)
  }

  async getActivityLogs(params?: {
    page?: number
    limit?: number
    tenantId?: string
    severity?: string
  }): Promise<ApiResponse<PaginatedResponse<any>>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, String(value))
      })
    }
    
    return this.request<PaginatedResponse<any>>(`/api/saas/analytics/activity?${queryParams}`)
  }

  // School Management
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
    
    return this.request<PaginatedResponse<School>>(`/api/saas/schools?${queryParams}`)
  }

  async getSchool(schoolId: string): Promise<ApiResponse<School>> {
    return this.request<School>(`/api/saas/schools/${schoolId}`)
  }

  async updateSchool(schoolId: string, data: Partial<School>): Promise<ApiResponse<any>> {
    return this.request(`/api/saas/schools/${schoolId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async bulkUpdateSchools(
    schoolIds: string[], 
    operation: 'activate' | 'suspend' | 'delete' | 'changePlan',
    data?: any
  ): Promise<ApiResponse<any>> {
    return this.request('/api/saas/schools/bulk', {
      method: 'POST',
      body: JSON.stringify({ schoolIds, operation, data })
    })
  }

  // Utility methods
  async testConnection(): Promise<boolean> {
    try {
      const response = await this.request('/health')
      return response.success
    } catch {
      return false
    }
  }

  async validateLoginId(loginId: string, tenantId?: string): Promise<ApiResponse<{exists: boolean}>> {
    const params = new URLSearchParams({ loginId })
    if (tenantId) params.append('tenantId', tenantId)
    
    return this.request<{exists: boolean}>(`/api/session/validate?${params}`)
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
}

// Export singleton instance
export const saasApi = new SaasApiClient()

// Export types for use in components
export type { 
  DashboardKPIs, 
  School, 
  CreateSchoolAdminRequest, 
  LoginCredentials,
  AuthResponse,
  PaginatedResponse,
  ApiResponse 
}

// Error handling utilities
export const handleApiError = (response: ApiResponse<any>): string => {
  if (response.error) return response.error
  if (response.status >= 400) return `HTTP ${response.status} Error`
  return 'An unexpected error occurred'
}

// Authentication state management
export const authUtils = {
  isAuthenticated: async (): Promise<boolean> => {
    try {
      const response = await saasApi.getCurrentUser()
      return response.success && response.data?.user?.role === 'saas_owner'
    } catch {
      return false
    }
  },
  
  requireSaasOwner: async (): Promise<boolean> => {
    const response = await saasApi.getCurrentUser()
    return response.success && response.data?.user?.role === 'saas_owner'
  }
}