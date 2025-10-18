import type { ApiResponse, PaginatedResponse } from "../types"

class ApiClient {
  private baseUrl: string
  private defaultHeaders: Record<string, string>

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api"
    this.defaultHeaders = {
      "Content-Type": "application/json",
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`
    const config: RequestInit = {
      headers: {
        ...this.defaultHeaders,
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error?.message || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error)
      throw error
    }
  }

  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    const url = params ? `${endpoint}?${new URLSearchParams(params).toString()}` : endpoint
    return this.request<T>(url, { method: "GET" })
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }

  // Convenience methods for paginated responses
  async getPaginated<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<PaginatedResponse<T>>> {
    return this.get<PaginatedResponse<T>>(endpoint, params)
  }
}

export const apiClient = new ApiClient()

// Specific API methods
export const dashboardApi = {
  getKPIs: () => apiClient.get("/dashboard/kpis"),
  getRevenue: () => apiClient.get("/dashboard/revenue"),
  getActivity: () => apiClient.get("/dashboard/activity"),
  getAlerts: () => apiClient.get("/dashboard/alerts"),
  getSystemMetrics: () => apiClient.get("/dashboard/system-metrics"),
}

export const tenantsApi = {
  getAll: (params?: any) => apiClient.getPaginated("/tenants", params),
  getById: (id: string) => apiClient.get(`/tenants/${id}`),
  create: (data: any) => apiClient.post("/tenants", data),
  update: (id: string, data: any) => apiClient.patch(`/tenants/${id}`, data),
  delete: (id: string) => apiClient.delete(`/tenants/${id}`),
  impersonate: (id: string, data: any) => apiClient.post(`/tenants/${id}/impersonate`, data),
  changePlan: (id: string, data: any) => apiClient.post(`/tenants/${id}/change-plan`, data),
  getUsers: (id: string, params?: any) => apiClient.get(`/tenants/${id}/users`, params),
  getInvoices: (id: string, params?: any) => apiClient.get(`/tenants/${id}/invoices`, params),
  getUsage: (id: string, params?: any) => apiClient.get(`/tenants/${id}/usage`, params),
  getWebhookDeliveries: (id: string, params?: any) => apiClient.get(`/tenants/${id}/webhook-deliveries`, params),
  getAuditLogs: (id: string, params?: any) => apiClient.get(`/tenants/${id}/audit-logs`, params),
  export: (params?: any) => apiClient.get("/tenants/export", params),
  bulkOperation: (data: any) => apiClient.post("/tenants/bulk", data),
}

export const usersApi = {
  create: (tenantId: string, data: any) => apiClient.post(`/tenants/${tenantId}/users`, data),
  update: (tenantId: string, userId: string, data: any) =>
    apiClient.patch(`/tenants/${tenantId}/users/${userId}`, data),
  delete: (tenantId: string, userId: string) => apiClient.delete(`/tenants/${tenantId}/users/${userId}`),
}

export const webhooksApi = {
  retryDelivery: (deliveryId: string) => apiClient.post(`/webhook-deliveries/${deliveryId}/retry`),
}

export const featureFlagsApi = {
  getAll: (params?: any) => apiClient.get("/feature-flags", params),
  create: (data: any) => apiClient.post("/feature-flags", data),
  update: (id: string, data: any) => apiClient.patch(`/feature-flags/${id}`, data),
  delete: (id: string) => apiClient.delete(`/feature-flags/${id}`),
}

export const plansApi = {
  getAll: () => apiClient.get("/plans"),
}

export const securityApi = {
  getEvents: (params?: any) => apiClient.get("/security/events", params),
}

export const incidentsApi = {
  getAll: (params?: any) => apiClient.get("/incidents", params),
}

export const automationApi = {
  getRules: (params?: any) => apiClient.get("/automation/rules", params),
  createRule: (data: any) => apiClient.post("/automation/rules", data),
  updateRule: (id: string, data: any) => apiClient.patch(`/automation/rules/${id}`, data),
  deleteRule: (id: string) => apiClient.delete(`/automation/rules/${id}`),
}

export const templatesApi = {
  getAll: (params?: any) => apiClient.get("/templates", params),
  create: (data: any) => apiClient.post("/templates", data),
  update: (id: string, data: any) => apiClient.patch(`/templates/${id}`, data),
  delete: (id: string) => apiClient.delete(`/templates/${id}`),
}
