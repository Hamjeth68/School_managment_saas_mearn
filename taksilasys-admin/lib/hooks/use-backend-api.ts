/**
 * React Query hooks for backend API integration
 * Connected to the actual multi-tenant school management backend
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { apiClient, type DashboardKPIs, type RevenueData, type ActivityLogItem, type School, type User, type CreateSchoolAdminRequest, type CreateTeacherRequest, type CreateParentRequest } from '../api'

// Dashboard Analytics Hooks
export function useDashboardKPIs() {
  return useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: () => apiClient.getDashboardKPIs(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        return { data: data.data }
      }
      return { data: null }
    }
  })
}

export function useDashboardRevenue(params?: { period?: 'month' | 'quarter' | 'year'; months?: number }) {
  return useQuery({
    queryKey: ['dashboard-revenue', params],
    queryFn: () => apiClient.getRevenueData(params),
    staleTime: 10 * 60 * 1000, // 10 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        return { data: data.data }
      }
      return { data: [] }
    }
  })
}

export function useDashboardActivity(params?: {
  page?: number;
  limit?: number;
  tenantId?: string;
  severity?: string;
  type?: string;
}) {
  return useQuery({
    queryKey: ['dashboard-activity', params],
    queryFn: () => apiClient.getActivityLogs(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        return { data: data.data.items || [] }
      }
      return { data: [] }
    }
  })
}

export function useDashboardAlerts() {
  return useQuery({
    queryKey: ['dashboard-alerts'],
    queryFn: () => apiClient.getActivityLogs({ severity: 'error', limit: 50 }),
    staleTime: 1 * 60 * 1000, // 1 minute
    select: (data) => {
      if (data.status === 200 && data.data) {
        const alerts = data.data.items?.map(item => ({
          ...item,
          severity: item.severity as 'critical' | 'warning' | 'info',
          acknowledged: false, // Add this field for compatibility
          message: item.description,
          createdAt: item.timestamp
        })) || []
        return { data: alerts }
      }
      return { data: [] }
    }
  })
}

// Schools/Tenants Management Hooks
export function useSchools(params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  plan?: string;
}) {
  return useQuery({
    queryKey: ['schools', params],
    queryFn: () => apiClient.getSchools(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export function useSchool(id: string) {
  return useQuery({
    queryKey: ['school', id],
    queryFn: () => apiClient.getSchool(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useCreateSchoolAdmin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateSchoolAdminRequest) => apiClient.createSchoolAdmin(data),
    onSuccess: (response) => {
      if (response.status === 201) {
        queryClient.invalidateQueries({ queryKey: ['schools'] })
        queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] })
        toast.success('School Admin created successfully!')
        return response.data
      } else {
        throw new Error(response.error || 'Failed to create School Admin')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create School Admin')
    }
  })
}

export function useUpdateSchool() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<School> }) => apiClient.updateSchool(id, data),
    onSuccess: (response, { id }) => {
      if (response.status === 200) {
        queryClient.invalidateQueries({ queryKey: ['school', id] })
        queryClient.invalidateQueries({ queryKey: ['schools'] })
        toast.success('School updated successfully!')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update school')
    }
  })
}

export function useDeleteSchool() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => apiClient.deleteSchool(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schools'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] })
      toast.success('School deleted successfully!')
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete school')
    }
  })
}

// Bulk Operations
export function useBulkSchoolOperation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ schoolIds, operation, data }: { 
      schoolIds: string[]; 
      operation: 'suspend' | 'activate' | 'delete';
      data?: any 
    }) => apiClient.bulkUpdateSchools(schoolIds, operation, data),
    onSuccess: (response, { schoolIds, operation }) => {
      queryClient.invalidateQueries({ queryKey: ['schools'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard-kpis'] })
      toast.success(`Successfully ${operation}d ${schoolIds.length} school(s)`)
    },
    onError: (error: any) => {
      toast.error(error.message || 'Bulk operation failed')
    }
  })
}

// User Management Hooks
export function useUsers(params?: {
  tenantId?: string;
  role?: 'saas_owner' | 'school_admin' | 'teacher' | 'parent' | 'student';
  page?: number;
  limit?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => apiClient.getUsers(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
    select: (data) => {
      if (data.status === 200 && data.data) {
        // Add mock stats for compatibility with existing UI
        const users = data.data.items || []
        const stats = {
          total: users.length,
          active: users.filter(u => u.role !== 'student').length,
          suspended: 0, // Would need to track this in backend
          admins: users.filter(u => ['saas_owner', 'school_admin'].includes(u.role)).length
        }
        return {
          data: {
            ...data.data,
            stats
          }
        }
      }
      return { data: { items: [], stats: { total: 0, active: 0, suspended: 0, admins: 0 } } }
    }
  })
}

export function useCreateTeacher() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateTeacherRequest) => apiClient.createTeacher(data),
    onSuccess: (response) => {
      if (response.status === 201) {
        queryClient.invalidateQueries({ queryKey: ['users'] })
        toast.success('Teacher created successfully!')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create teacher')
    }
  })
}

export function useCreateParent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateParentRequest) => apiClient.createParent(data),
    onSuccess: (response) => {
      if (response.status === 201) {
        queryClient.invalidateQueries({ queryKey: ['users'] })
        toast.success('Parent created successfully!')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create parent')
    }
  })
}

// Impersonation
export function useImpersonateUser() {
  return useMutation({
    mutationFn: ({ userId, reason }: { userId: string; reason: string }) => 
      apiClient.impersonateUser(userId, reason),
    onSuccess: (response) => {
      if (response.status === 200) {
        // The auth context will handle the token update
        toast.success('Impersonation started successfully')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to start impersonation')
    }
  })
}

export function useStopImpersonation() {
  return useMutation({
    mutationFn: () => apiClient.stopImpersonation(),
    onSuccess: (response) => {
      if (response.status === 200) {
        toast.success('Impersonation stopped successfully')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to stop impersonation')
    }
  })
}

// Export functionality
export function useExportSchools() {
  return useMutation({
    mutationFn: (params?: { format: 'csv' | 'excel'; filters?: Record<string, any> }) => 
      apiClient.exportSchools(params),
    onSuccess: (response) => {
      if (response.status === 200 && response.data?.downloadUrl) {
        window.open(response.data.downloadUrl, '_blank')
        toast.success('Export started! Download will begin shortly.')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Export failed')
    }
  })
}

export function useExportUsers() {
  return useMutation({
    mutationFn: (params?: { 
      format: 'csv' | 'excel'; 
      tenantId?: string; 
      role?: 'saas_owner' | 'school_admin' | 'teacher' | 'parent' | 'student' 
    }) => apiClient.exportUsers(params),
    onSuccess: (response) => {
      if (response.status === 200 && response.data?.downloadUrl) {
        window.open(response.data.downloadUrl, '_blank')
        toast.success('Export started! Download will begin shortly.')
      }
    },
    onError: (error: any) => {
      toast.error(error.message || 'Export failed')
    }
  })
}

// Billing hooks (mock implementation for now since billing endpoints aren't in backend yet)
export function useBillingOverview() {
  return useQuery({
    queryKey: ['billing-overview'],
    queryFn: async () => {
      // Mock data until billing endpoints are implemented in backend
      return {
        status: 200,
        data: {
          totalRevenue: 125000,
          mrr: 25000,
          outstandingAmount: 5000,
          activeSubscriptions: 45,
          revenueChart: [
            { month: 'Jan', revenue: 20000 },
            { month: 'Feb', revenue: 22000 },
            { month: 'Mar', revenue: 25000 },
            { month: 'Apr', revenue: 23000 },
            { month: 'May', revenue: 25000 },
            { month: 'Jun', revenue: 27000 }
          ]
        }
      }
    },
    staleTime: 10 * 60 * 1000
  })
}

export function useInvoices(params?: Record<string, any>) {
  return useQuery({
    queryKey: ['invoices', params],
    queryFn: async () => ({
      status: 200,
      data: {
        items: [],
        pagination: { page: 1, limit: 10, total: 0, pages: 0 }
      }
    }),
    staleTime: 5 * 60 * 1000
  })
}

export function useSubscriptions() {
  return useQuery({
    queryKey: ['subscriptions'],
    queryFn: async () => ({
      status: 200,
      data: { items: [] }
    }),
    staleTime: 5 * 60 * 1000
  })
}

export function usePaymentMethods() {
  return useQuery({
    queryKey: ['payment-methods'],
    queryFn: async () => ({
      status: 200,
      data: { items: [] }
    }),
    staleTime: 5 * 60 * 1000
  })
}

// Analytics hooks for different sections
export function useBulkUserOperation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: { action: string; userIds: string[] }) => {
      // Mock implementation
      return { status: 200, data: { affected: data.userIds.length } }
    },
    onSuccess: (response, data) => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success(`${data.action} applied to ${data.userIds.length} users`)
    },
    onError: (error: any) => {
      toast.error(error.message || 'Bulk operation failed')
    }
  })
}

// Re-export commonly used hooks with their original names for compatibility
export const useTenants = useSchools
export const useTenant = useSchool
export const useCreateTenant = useCreateSchoolAdmin
export const useUpdateTenant = useUpdateSchool
export const useBulkTenantOperation = useBulkSchoolOperation
export const useExportTenants = useExportSchools