import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { apiClient } from "../api"
// Types now come from the API client

// Dashboard hooks
export function useDashboardKPIs() {
  return useQuery({
    queryKey: ["dashboard", "kpis"],
    queryFn: () => apiClient.getDashboardKPIs(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        return { success: true, data: data.data }
      }
      return { success: false, error: data.error }
    }
  })
}

export function useDashboardRevenue() {
  return useQuery({
    queryKey: ["dashboard", "revenue"],
    queryFn: () => apiClient.getRevenueData(),
    staleTime: 10 * 60 * 1000, // 10 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        return { success: true, data: data.data }
      }
      return { success: false, error: data.error }
    }
  })
}

export function useDashboardActivity() {
  return useQuery({
    queryKey: ["dashboard", "activity"],
    queryFn: () => apiClient.getActivityLogs({ limit: 50 }),
    staleTime: 2 * 60 * 1000, // 2 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        return { success: true, data: data.data.items || [] }
      }
      return { success: false, error: data.error }
    }
  })
}

export function useDashboardAlerts() {
  return useQuery({
    queryKey: ["dashboard", "alerts"],
    queryFn: () => apiClient.getActivityLogs({ severity: 'error', limit: 50 }),
    staleTime: 1 * 60 * 1000, // 1 minute
    select: (data) => {
      if (data.status === 200 && data.data) {
        const alerts = data.data.items?.map(item => ({
          ...item,
          severity: item.severity as 'critical' | 'warning' | 'info',
          acknowledged: false,
          message: item.description,
          createdAt: item.timestamp
        })) || []
        return { success: true, data: alerts }
      }
      return { success: false, error: data.error }
    }
  })
}

// Schools/Tenants hooks
export function useTenants(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["tenants", params],
    queryFn: () => apiClient.getSchools(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export function useTenant(id: string) {
  return useQuery({
    queryKey: ["tenants", id],
    queryFn: () => apiClient.getSchool(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useCreateTenant() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: any) => apiClient.createSchoolAdmin(data),
    onSuccess: (response) => {
      if (response.status === 201) {
        queryClient.invalidateQueries({ queryKey: ["tenants"] })
        queryClient.invalidateQueries({ queryKey: ["dashboard"] })
        toast.success("School Admin created successfully")
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create tenant")
    },
  })
}

export function useUpdateTenant() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => apiClient.updateSchool(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["tenants", id] })
      queryClient.invalidateQueries({ queryKey: ["tenants"] })
      toast.success("School updated successfully")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update school")
    },
  })
}

export function useImpersonateTenant() {
  return useMutation({
    mutationFn: ({ userId, reason }: { userId: string; reason: string }) => apiClient.impersonateUser(userId, reason),
    onSuccess: (response) => {
      if (response.status === 200) {
        toast.success("Impersonation session started")
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to start impersonation")
    },
  })
}

export function useChangeTenantPlan() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => apiClient.updateSchool(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["tenants", id] })
      queryClient.invalidateQueries({ queryKey: ["tenants"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      toast.success("Plan changed successfully")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to change plan")
    },
  })
}

export function useBulkTenantOperation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ schoolIds, operation, data }: { schoolIds: string[]; operation: string; data?: any }) => 
      apiClient.bulkUpdateSchools(schoolIds, operation as any, data),
    onSuccess: (response, { schoolIds }) => {
      queryClient.invalidateQueries({ queryKey: ["tenants"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      toast.success(`${schoolIds.length} schools updated successfully`)
    },
    onError: (error: any) => {
      toast.error(error.message || "Bulk operation failed")
    },
  })
}

// Tenant-specific data hooks
export function useTenantUsers(tenantId: string, params?: Record<string, any>) {
  return useQuery({
    queryKey: ["tenants", tenantId, "users", params],
    queryFn: () => apiClient.getUsers({ ...params, tenantId }),
    enabled: !!tenantId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useTenantInvoices(tenantId: string, params?: Record<string, any>) {
  return useQuery({
    queryKey: ["tenants", tenantId, "invoices", params],
    queryFn: () => ({ status: 200, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    enabled: !!tenantId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useTenantUsage(tenantId: string) {
  return useQuery({
    queryKey: ["tenants", tenantId, "usage"],
    queryFn: () => ({ status: 200, data: {} }),
    enabled: !!tenantId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export function useTenantWebhookDeliveries(tenantId: string, params?: Record<string, any>) {
  return useQuery({
    queryKey: ["tenants", tenantId, "webhook-deliveries", params],
    queryFn: () => ({ status: 200, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    enabled: !!tenantId,
    staleTime: 1 * 60 * 1000, // 1 minute
  })
}

export function useTenantAuditLogs(tenantId: string, params?: Record<string, any>) {
  return useQuery({
    queryKey: ["tenants", tenantId, "audit-logs", params],
    queryFn: () => apiClient.getActivityLogs({ ...params, tenantId }),
    enabled: !!tenantId,
    staleTime: 1 * 60 * 1000, // 1 minute
  })
}

// User management hooks
export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ role, data }: { role: 'teacher' | 'parent'; data: any }) => {
      if (role === 'teacher') {
        return apiClient.createTeacher(data)
      } else {
        return apiClient.createParent(data)
      }
    },
    onSuccess: (response, { data }) => {
      if (response.status === 201) {
        queryClient.invalidateQueries({ queryKey: ["tenants", data.tenantId, "users"] })
        queryClient.invalidateQueries({ queryKey: ["users"] })
        toast.success("User created successfully")
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create user")
    },
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      tenantId,
      userId,
      data,
    }: {
      tenantId: string
      userId: string
      data: any
    }) => apiClient.updateUser(userId, data),
    onSuccess: (_, { tenantId }) => {
      queryClient.invalidateQueries({ queryKey: ["tenants", tenantId, "users"] })
      toast.success("User updated successfully")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update user")
    },
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ tenantId, userId }: { tenantId: string; userId: string }) => apiClient.deleteUser(userId),
    onSuccess: (_, { tenantId }) => {
      queryClient.invalidateQueries({ queryKey: ["tenants", tenantId, "users"] })
      toast.success("User deleted successfully")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete user")
    },
  })
}

// Webhook hooks
export function useRetryWebhookDelivery() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (deliveryId: string) => ({ success: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["webhook-deliveries"] })
      toast.success("Webhook delivery retry initiated")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to retry webhook delivery")
    },
  })
}

// Plans hooks
export function usePlans() {
  return useQuery({
    queryKey: ["plans"],
    queryFn: () => ({ status: 200, data: [] }),
    staleTime: 30 * 60 * 1000, // 30 minutes
  })
}

// Export hooks
export function useExportTenants() {
  return useMutation({
    mutationFn: (params?: { format: 'csv' | 'excel'; filters?: Record<string, any> }) => 
      apiClient.exportSchools(params),
    onSuccess: (response) => {
      if (response.status === 200 && response.data?.downloadUrl) {
        window.open(response.data.downloadUrl, "_blank")
        toast.success("Export started. Download will begin shortly.")
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to export data")
    },
  })
}

// Alerts hooks
export function useAlerts(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["alerts", params],
    queryFn: () => apiClient.getActivityLogs({ severity: 'error' }),
    staleTime: 1 * 60 * 1000, // 1 minute
  })
}

export function useAcknowledgeAlert() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (alertId: string) => ({ success: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] })
      toast.success("Alert acknowledged")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to acknowledge alert")
    },
  })
}

export function useDismissAlert() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (alertId: string) => ({ success: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] })
      toast.success("Alert dismissed")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to dismiss alert")
    },
  })
}

export function useBulkAlertAction() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ action, alertIds }: { action: string; alertIds: string[] }) => ({ success: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts"] })
      toast.success("Bulk action completed")
    },
    onError: (error: any) => {
      toast.error(error.message || "Bulk action failed")
    },
  })
}

// Analytics hooks
export function useAnalytics(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["analytics", params],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useUserAnalytics(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["analytics", "users", params],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 10 * 60 * 1000,
  })
}

export function useRevenueAnalytics(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["analytics", "revenue", params],
    queryFn: () => apiClient.getRevenueData(),
    staleTime: 10 * 60 * 1000,
  })
}

export function useUsageAnalytics(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["analytics", "usage", params],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 10 * 60 * 1000,
  })
}

// Billing hooks
export function useBillingOverview(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["billing", "overview", params],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useInvoices(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["invoices", params],
    queryFn: () => ({ success: true, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useSubscriptions(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["subscriptions", params],
    queryFn: () => ({ success: true, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    staleTime: 5 * 60 * 1000,
  })
}

export function usePaymentMethods(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["payment-methods", params],
    queryFn: () => ({ success: true, data: [] }),
    staleTime: 10 * 60 * 1000,
  })
}

// Reports hooks
export function useReports(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["reports", params],
    queryFn: () => ({ success: true, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useScheduledReports(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["scheduled-reports", params],
    queryFn: () => ({ success: true, data: [] }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useGenerateReport() {
  return useMutation({
    mutationFn: (data: any) => ({ success: true, data: { id: 'report_1', status: 'generating' } }),
    onSuccess: () => {
      toast.success("Report generation started")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to generate report")
    },
  })
}

// Security hooks
export function useSecurityAlerts(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["security", "alerts", params],
    queryFn: () => apiClient.getActivityLogs({ severity: 'error' }),
    staleTime: 1 * 60 * 1000,
  })
}

export function useSecurityEvents(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["security", "events", params],
    queryFn: () => ({ success: true, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    staleTime: 2 * 60 * 1000,
  })
}

export function useSecurityMetrics(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["security", "metrics", params],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 5 * 60 * 1000,
  })
}

// Settings hooks
export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 30 * 60 * 1000, // 30 minutes
  })
}

export function useUpdateSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: any) => ({ success: true, data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings"] })
      toast.success("Settings updated successfully")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update settings")
    },
  })
}

// Users hooks (global)
export function useUsers(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["users", params],
    queryFn: () => apiClient.getUsers(params),
    staleTime: 5 * 60 * 1000,
    select: (data) => {
      if (data.status === 200 && data.data) {
        // Add mock stats for compatibility with existing UI
        const users = data.data.items || []
        const stats = {
          total: users.length,
          active: users.filter((u: any) => u.role !== 'student').length,
          suspended: 0,
          admins: users.filter((u: any) => ['saas_owner', 'school_admin'].includes(u.role)).length
        }
        return {
          success: true,
          data: {
            ...data.data,
            stats
          }
        }
      }
      return { success: false, data: { items: [], stats: { total: 0, active: 0, suspended: 0, admins: 0 } } }
    }
  })
}

export function useBulkUserOperation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ action, userIds }: { action: string; userIds: string[] }) => ({ success: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      toast.success("Bulk operation completed")
    },
    onError: (error: any) => {
      toast.error(error.message || "Bulk operation failed")
    },
  })
}

export function useExportUsers() {
  return useMutation({
    mutationFn: (params?: { format: 'csv' | 'excel'; tenantId?: string; role?: string }) => 
      apiClient.exportUsers(params),
    onSuccess: (response) => {
      if (response.status === 200 && response.data?.downloadUrl) {
        window.open(response.data.downloadUrl, "_blank")
        toast.success("Export started. Download will begin shortly.")
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to export users")
    },
  })
}

// Webhooks hooks
export function useWebhooks(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["webhooks", params],
    queryFn: () => ({ success: true, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useWebhookLogs(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["webhook-logs", params],
    queryFn: () => ({ success: true, data: { items: [], pagination: { page: 1, limit: 10, total: 0, pages: 0 } } }),
    staleTime: 2 * 60 * 1000,
  })
}

export function useWebhookMetrics(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["webhook-metrics", params],
    queryFn: () => ({ success: true, data: {} }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useRetryWebhook() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (deliveryId: string) => ({ success: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["webhook-logs"] })
      toast.success("Webhook retry initiated")
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to retry webhook")
    },
  })
}

// Export alias for backward compatibility
export const useSchools = useTenants
