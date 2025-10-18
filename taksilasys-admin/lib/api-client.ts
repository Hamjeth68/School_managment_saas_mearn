/**
 * Production-Ready API Client for TaksilaSys-Admin SaaS Owner Portal
 * Connects with the backend to fetch real-time data
 * Falls back to mock data when backend is unavailable
 */

import { mockApi } from './mock-api'

// Environment-based API configuration
// Remove /api from base URL since it's added in endpoints
const getBaseUrl = () => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'
  // Remove trailing /api if present since we add it in endpoints
  return envUrl.replace(/\/api\/?$/, '')
}

const API_BASE_URL = getBaseUrl()
const BACKEND_ENDPOINTS = [
  API_BASE_URL,
  'http://localhost:5000',
  'http://127.0.0.1:5000'
]

// Types for API responses
interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

interface PaginationParams {
  page?: number
  limit?: number
  search?: string
  status?: string
  plan?: string
}

interface PaginatedResponse<T> {
  items: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Authentication types
interface LoginCredentials {
  loginId: string
  password: string
  tenantId?: string
}

interface AuthResponse {
  user: {
    id: string
    loginId: string
    firstName: string
    lastName: string
    email: string
    role: 'saas_owner' | 'school_admin' | 'teacher' | 'student' | 'parent'
    tenantId: string
    permissions: string[]
    school?: {
      id: string
      name: string
      tenantId: string
    }
  }
  expiresAt: string
}

// Dashboard KPIs interface
interface DashboardKPIs {
  // Revenue metrics
  mrr: number
  arr: number
  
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

// School/Tenant interface
interface School {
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
    features: string[]
  }
  isActive: boolean
  createdAt: string
  updatedAt: string
  settings: {
    timezone: string
    currency: string
    language: string
    dateFormat: string
  }
  stats?: {
    admins: number
    teachers: number
    students: number
    parents: number
    totalUsers: number
  }
}

// Analytics interfaces
interface RevenueAnalytics {
  month: string
  date: string
  revenue: number
  newRevenue: number
  churnRevenue: number
}

interface UserEngagementData {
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

class ProductionApiClient {
  private baseURL: string
  private token: string | null = null
  private useMockMode: boolean = false
  private backendAvailable: boolean | null = null

  constructor() {
    this.baseURL = API_BASE_URL
    this.token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null
    this.useMockMode = process.env.NEXT_PUBLIC_MOCK_API === 'true'
    
    // Check backend availability on initialization
    if (typeof window !== 'undefined' && !this.useMockMode) {
      this.checkBackendAvailability()
    }
  }

  private async checkBackendAvailability(): Promise<void> {
    try {
      const isAvailable = await this.healthCheck()
      this.backendAvailable = isAvailable
      if (!isAvailable) {
        console.warn('Backend not available, falling back to mock mode')
        this.useMockMode = true
      }
    } catch {
      this.backendAvailable = false
      this.useMockMode = true
    }
  }

  // Connection retry with multiple endpoints
  private async requestWithRetry<T>(
    endpoint: string,
    options: RequestInit = {},
    useAuth = true,
    retryCount = 0
  ): Promise<ApiResponse<T>> {
    const maxRetries = BACKEND_ENDPOINTS.length - 1
    const currentBaseUrl = retryCount < BACKEND_ENDPOINTS.length ? BACKEND_ENDPOINTS[retryCount] : this.baseURL
    
    try {
      return await this.request(endpoint, options, useAuth, currentBaseUrl)
    } catch (error: any) {
      // If it's a network error and we have more endpoints to try
      if (retryCount < maxRetries && (error.name === 'NetworkError' || error.name === 'AbortError')) {
        console.warn(`Failed to connect to ${currentBaseUrl}, trying next endpoint...`)
        return this.requestWithRetry(endpoint, options, useAuth, retryCount + 1)
      }
      throw error
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    useAuth = true,
    customBaseUrl?: string
  ): Promise<ApiResponse<T>> {
    const baseUrl = customBaseUrl || this.baseURL
    const url = `${baseUrl}${endpoint}`
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    // Add authentication header if available and needed
    if (useAuth && this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 15000) // 15s timeout

      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include', // Important for cookie-based auth
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      let responseData: any = {}
      const contentType = response.headers.get('content-type')
      
      if (contentType && contentType.includes('application/json')) {
        try {
          responseData = await response.json()
        } catch (e) {
          responseData = {}
        }
      }

      if (!response.ok) {
        // Handle authentication errors specifically
        if (response.status === 401) {
          // Clear any stored tokens on 401
          this.clearAuthToken()
          return {
            success: false,
            error: responseData.error || 'Authentication required. Please log in.',
          }
        }
        
        return {
          success: false,
          error: responseData.error || responseData.message || `HTTP ${response.status}: ${response.statusText}`,
        }
      }

      // Backend already returns { success: true, data: {...} } format
      // so we return it directly instead of double-wrapping
      if (responseData && typeof responseData === 'object' && 'success' in responseData) {
        return responseData
      }
      
      // Fallback for old endpoints that don't follow the new format
      return {
        success: true,
        data: responseData,
      }

    } catch (error: any) {
      if (error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request timeout. Please try again.',
        }
      }
      
      return {
        success: false,
        error: error.message || 'Network error. Please check your connection.',
      }
    }
  }

  // Set authentication token
  setAuthToken(token: string) {
    this.token = token
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token)
    }
  }

  // Remove authentication token
  clearAuthToken() {
    this.token = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      // Try multiple endpoints for health check (backend uses /health not /api/health)
      for (const endpoint of BACKEND_ENDPOINTS) {
        try {
          const response = await fetch(`${endpoint}/health`, {
            method: 'GET',
            signal: AbortSignal.timeout(5000) // 5s timeout for health check
          })
          if (response.ok) {
            // Update baseURL to working endpoint
            this.baseURL = endpoint
            return true
          }
        } catch (e) {
          continue
        }
      }
      return false
    } catch {
      return false
    }
  }

  // Authentication endpoints
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    if (this.useMockMode) {
      return mockApi.login(credentials)
    }
    
    const response = await this.requestWithRetry<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }, false)

    // Set token if login successful (though we're using cookies, this is for backup)
    if (response.success && response.data) {
      // Token would be set via HTTP-only cookie by backend
      // But we can still store user info if needed
    }

    return response
  }

  async logout(): Promise<ApiResponse<void>> {
    const response = await this.requestWithRetry<void>('/api/auth/logout', {
      method: 'POST',
    })
    
    this.clearAuthToken()
    return response
  }

  async getCurrentUser(): Promise<ApiResponse<{ user: AuthResponse['user'] }>> {
    if (this.useMockMode) {
      return mockApi.getCurrentUser()
    }
    
    return this.requestWithRetry<{ user: AuthResponse['user'] }>('/api/auth/me')
  }

  async changePassword(data: {
    currentPassword: string
    newPassword: string
  }): Promise<ApiResponse<{ message: string }>> {
    return this.request('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Dashboard & Analytics endpoints
  async getDashboardKPIs(): Promise<ApiResponse<DashboardKPIs>> {
    if (this.useMockMode) {
      return mockApi.getDashboardKPIs()
    }
    
    try {
      return await this.requestWithRetry<DashboardKPIs>('/api/saas/dashboard/kpis')
    } catch (error) {
      console.warn('Backend getDashboardKPIs failed, trying mock mode', error)
      this.useMockMode = true
      return mockApi.getDashboardKPIs()
    }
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

  async getUserEngagementAnalytics(params?: {
    days?: number
    tenantId?: string
  }): Promise<ApiResponse<UserEngagementData>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request<UserEngagementData>(`/api/analytics/engagement?${queryParams}`)
  }

  async getRealTimeAnalytics(params?: {
    minutes?: number
  }): Promise<ApiResponse<{
    activeUsers: number
    totalRequests: number
    errorCount: number
    errorRate: number
    averageResponseTime: number
    topEndpoints: Array<{ _id: string; count: number }>
    recentActivity: Array<any>
  }>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/analytics/realtime?${queryParams}`)
  }

  // School/Tenant Management endpoints
  async getSchools(params?: PaginationParams): Promise<ApiResponse<{
    schools: School[]
    pagination: PaginatedResponse<School>['pagination']
  }>> {
    if (this.useMockMode) {
      return mockApi.getSchools(params)
    }
    
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.requestWithRetry(`/api/saas/schools?${queryParams}`)
  }

  async getSchool(schoolId: string): Promise<ApiResponse<School & { stats: any }>> {
    return this.requestWithRetry(`/api/saas/schools/${schoolId}`)
  }

  async createSchool(schoolData: {
    schoolName: string
    displayName: string
    contactEmail: string
    contactPhone?: string
    address?: string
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
  }): Promise<ApiResponse<{ 
    school: School
    admin: any
    message: string 
  }>> {
    if (this.useMockMode) {
      return mockApi.createSchool(schoolData)
    }
    
    return this.requestWithRetry('/api/saas/schools', {
      method: 'POST',
      body: JSON.stringify(schoolData),
    })
  }

  async updateSchool(schoolId: string, data: Partial<{
    displayName: string
    description: string
    address: string
    contactInfo: School['contactInfo']
    subscription: School['subscription']
    settings: School['settings']
    isActive: boolean
  }>): Promise<ApiResponse<{ 
    message: string
    school: School 
  }>> {
    if (this.useMockMode) {
      return mockApi.updateSchool(schoolId, data)
    }
    
    return this.requestWithRetry(`/api/saas/schools/${schoolId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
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
    if (this.useMockMode) {
      return mockApi.bulkUpdateSchools(schoolIds, operation)
    }
    
    try {
      return await this.requestWithRetry('/api/saas/schools/bulk', {
        method: 'POST',
        body: JSON.stringify({ schoolIds, operation, data }),
      })
    } catch (error) {
      console.warn('Backend bulkUpdateSchools failed, trying mock mode', error)
      this.useMockMode = true
      return mockApi.bulkUpdateSchools(schoolIds, operation)
    }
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

  // User Management endpoints
  async getAllUsers(params?: PaginationParams & {
    role?: string
    tenantId?: string
    search?: string
    status?: string
  }): Promise<ApiResponse<{
    users: Array<{
      id: string
      loginId: string
      firstName?: string
      lastName?: string
      email: string
      phone?: string
      role: string
      tenantId: string
      schoolName: string
      isActive: boolean
      lastLogin?: string
      createdAt: string
      permissions?: any
      studentId?: string
      teacherId?: string
      parentId?: string
      studentIds?: string[]
    }>
    pagination: PaginatedResponse<any>['pagination']
  }>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/user-management/all?${queryParams}`)
  }

  async getUsersByTenant(tenantId: string, params?: PaginationParams): Promise<ApiResponse<{
    users: Array<{
      id: string
      loginId: string
      firstName?: string
      lastName?: string
      email: string
      phone?: string
      role: string
      isActive: boolean
      lastLogin?: string
      createdAt: string
      permissions?: any
      studentId?: string
      teacherId?: string
      parentId?: string
      studentIds?: string[]
    }>
    pagination: PaginatedResponse<any>['pagination']
  }>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/user-management/tenant/${tenantId}?${queryParams}`)
  }

  async createUser(userData: {
    tenantId: string
    role: 'school_admin' | 'teacher' | 'student' | 'parent'
    loginId: string
    email?: string
    password: string
    firstName?: string
    lastName?: string
    phone?: string
    permissions?: any
    studentId?: string
    teacherId?: string
    parentId?: string
    studentIds?: string[]
  }): Promise<ApiResponse<{
    message: string
    user: any
  }>> {
    return this.request('/api/user-management/', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  async updateUser(userId: string, role: string, data: any): Promise<ApiResponse<{
    message: string
    user: any
  }>> {
    return this.request(`/api/user-management/${userId}?role=${role}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteUser(userId: string, role: string, permanent = false): Promise<ApiResponse<{
    message: string
  }>> {
    return this.request(`/api/user-management/${userId}?role=${role}`, {
      method: 'DELETE',
      body: JSON.stringify({ permanent }),
    })
  }

  async getUserStatistics(tenantId: string): Promise<ApiResponse<{
    statistics: {
      admins: { total: number; active: number; inactive: number }
      teachers: { total: number; active: number; inactive: number }
      students: { total: number; active: number; inactive: number }
      parents: { total: number; active: number; inactive: number }
    }
    recentActivity: Array<any>
  }>> {
    return this.request(`/api/user-management/tenant/${tenantId}/statistics`)
  }

  async bulkUpdateUsers(userIds: Array<{ id: string; role: string }>, operation: 'activate' | 'deactivate' | 'delete', data?: any): Promise<ApiResponse<{
    message: string
    results: {
      success: number
      failed: number
      errors: string[]
    }
  }>> {
    return this.request('/api/user-management/bulk', {
      method: 'POST',
      body: JSON.stringify({ userIds, operation, data }),
    })
  }

  // Billing endpoints
  async getSubscriptionPlans(): Promise<ApiResponse<{
    plans: Array<{
      id: string
      planId: string
      name: string
      description: string
      price: number
      currency: string
      interval: string
      maxStudents: number
      maxTeachers: number
      features: string[]
    }>
  }>> {
    return this.request('/api/billing/plans')
  }

  async getSubscription(tenantId: string): Promise<ApiResponse<{
    subscription: any
    plan: any
  }>> {
    return this.request(`/api/billing/subscriptions/${tenantId}`)
  }

  async updateSubscription(tenantId: string, data: {
    action: 'change_plan' | 'cancel' | 'reactivate'
    planId?: string
    cancelAtPeriodEnd?: boolean
  }): Promise<ApiResponse<{
    message: string
    subscription: any
  }>> {
    return this.request(`/api/billing/subscriptions/${tenantId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async getInvoices(tenantId: string, params?: PaginationParams & {
    status?: string
  }): Promise<ApiResponse<{
    invoices: Array<any>
    pagination: PaginatedResponse<any>['pagination']
  }>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/billing/invoices/${tenantId}?${queryParams}`)
  }

  async createBillingPortalSession(tenantId: string, returnUrl?: string): Promise<ApiResponse<{
    url: string
  }>> {
    return this.request(`/api/billing/portal/${tenantId}`, {
      method: 'POST',
      body: JSON.stringify({ returnUrl }),
    })
  }

  // Activity logs
  async getActivityLogs(params?: PaginationParams & {
    tenantId?: string
    severity?: string
  }): Promise<ApiResponse<{
    logs: Array<{
      id: string
      title: string
      description: string
      type: string
      severity: string
      timestamp: string
      tenantId: string
      metadata: any
    }>
    pagination: PaginatedResponse<any>['pagination']
  }>> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, String(value))
      })
    }
    
    return this.request(`/api/saas/analytics/activity?${queryParams}`)
  }
}

// Export singleton instance
export const apiClient = new ProductionApiClient()

// Export types
export type {
  DashboardKPIs,
  School,
  LoginCredentials,
  AuthResponse,
  PaginatedResponse,
  ApiResponse,
  RevenueAnalytics,
  UserEngagementData,
}

// Utility functions
export const handleApiError = (error: any): string => {
  if (typeof error === 'string') return error
  if (error?.message) return error.message
  if (error?.error) return error.error
  return 'An unexpected error occurred'
}

// Initialize connection check silently for production
if (typeof window !== 'undefined') {
  apiClient.healthCheck().catch(() => {
    // Silently handle connection issues in production
  })
}
