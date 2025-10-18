import { useState, useEffect, useCallback } from 'react'
import { 
  backendApi,
  handleApiError,
  authUtils,
  type DashboardKPIs, 
  type School, 
  type CreateSchoolRequest, 
  type LoginCredentials,
  type AuthResponse,
  type ApiResponse,
  type PaginatedResponse,
  type RevenueAnalytics,
  type ActivityLogItem,
  type UserEngagementData
} from '@/lib/backend-api'

// Authentication Hook
export const useAuth = () => {
  const [user, setUser] = useState<AuthResponse['user'] | null>(null)
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  const checkAuth = useCallback(async () => {
    setLoading(true)
    try {
      const response = await backendApi.getCurrentUser()
      if (response.success && response.data?.user) {
        setUser(response.data.user)
        setAuthenticated(response.data.user.role === 'saas_owner')
        
        // Store token in localStorage if it's in the response
        if (response.data.token) {
          localStorage.setItem('auth_token', response.data.token)
        }
      } else {
        setUser(null)
        setAuthenticated(false)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
      setAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    setLoading(true)
    try {
      const response = await backendApi.login(credentials)
      if (response.success && response.data?.user) {
        setUser(response.data.user)
        setAuthenticated(response.data.user.role === 'saas_owner')
        
        // Store token in localStorage
        if (response.data.token) {
          localStorage.setItem('auth_token', response.data.token)
        }
        
        return { success: true }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (error) {
      console.error('Login failed:', error)
      return { success: false, error: 'Login failed - please check your connection' }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await backendApi.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear token from localStorage
      localStorage.removeItem('auth_token')
      setUser(null)
      setAuthenticated(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return {
    user,
    loading,
    authenticated,
    login,
    logout,
    checkAuth
  }
}

// Dashboard KPIs Hook
export const useDashboardKPIs = () => {
  const [data, setData] = useState<DashboardKPIs | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchKPIs = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await backendApi.getDashboardKPIs()
      if (response.success && response.data) {
        setData(response.data)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
      console.error('Dashboard KPIs fetch error:', err)
      setError('Failed to fetch dashboard data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchKPIs()
  }, [fetchKPIs])

  return {
    data,
    loading,
    error,
    refetch: fetchKPIs
  }
}

// Schools Management Hook
export const useSchools = (filters?: {
  page?: number
  limit?: number
  search?: string
  status?: string
  plan?: string
}) => {
  const [schools, setSchools] = useState<School[]>([])
  const [pagination, setPagination] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSchools = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await backendApi.getSchools(filters)
      if (response.success && response.data) {
        // Handle the backend response structure
        const schools = response.data.schools || []
        const pagination = response.data.pagination || null
        
        setSchools(schools)
        setPagination(pagination)
      } else {
        setError(handleApiError(response))
        setSchools([])
        setPagination(null)
      }
    } catch (err) {
      console.error('Schools fetch error:', err)
      setError('Failed to fetch schools')
      setSchools([])
      setPagination(null)
    } finally {
      setLoading(false)
    }
  }, [filters?.page, filters?.limit, filters?.search, filters?.status, filters?.plan])

  const createSchool = useCallback(async (schoolData: CreateSchoolRequest) => {
    try {
      const response = await backendApi.createSchool(schoolData)
      if (response.success) {
        await fetchSchools() // Refetch to update the list
        return { success: true, data: response.data }
      } else {
        return { 
          success: false, 
          error: handleApiError(response),
          field: (response as any).field // Pass field information for form validation
        }
      }
    } catch (err) {
      console.error('Create school error:', err)
      return { success: false, error: 'Failed to create school' }
    }
  }, [fetchSchools])

  const updateSchool = useCallback(async (schoolId: string, data: Partial<School>) => {
    try {
      const response = await backendApi.updateSchool(schoolId, data)
      if (response.success) {
        await fetchSchools() // Refetch to update the list
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (err) {
      console.error('Update school error:', err)
      return { success: false, error: 'Failed to update school' }
    }
  }, [fetchSchools])

  const bulkUpdate = useCallback(async (
    schoolIds: string[], 
    operation: 'activate' | 'suspend' | 'delete' | 'changePlan',
    data?: { plan?: string }
  ) => {
    try {
      const response = await backendApi.bulkUpdateSchools(schoolIds, operation, data)
      if (response.success) {
        await fetchSchools() // Refetch to update the list
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (err) {
      console.error('Bulk update error:', err)
      return { success: false, error: 'Bulk operation failed' }
    }
  }, [fetchSchools])

  const exportSchools = useCallback(async (params?: {
    format?: 'csv' | 'json'
    status?: string
    plan?: string
  }) => {
    try {
      const response = await backendApi.exportSchools(params)
      if (response.success) {
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (err) {
      console.error('Export schools error:', err)
      return { success: false, error: 'Failed to export schools' }
    }
  }, [])

  useEffect(() => {
    fetchSchools()
  }, [fetchSchools])

  return {
    schools,
    pagination,
    loading,
    error,
    refetch: fetchSchools,
    createSchool,
    updateSchool,
    bulkUpdate,
    exportSchools
  }
}

// Individual School Hook
export const useSchool = (schoolId: string | null) => {
  const [school, setSchool] = useState<School | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchSchool = useCallback(async () => {
    if (!schoolId) return
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await backendApi.getSchool(schoolId)
      if (response.success && response.data) {
        setSchool(response.data)
      } else {
        setError(handleApiError(response))
        setSchool(null)
      }
    } catch (err) {
      console.error('School fetch error:', err)
      setError('Failed to fetch school details')
      setSchool(null)
    } finally {
      setLoading(false)
    }
  }, [schoolId])

  useEffect(() => {
    fetchSchool()
  }, [fetchSchool])

  return {
    school,
    loading,
    error,
    refetch: fetchSchool
  }
}

// Revenue Analytics Hook
export const useRevenueAnalytics = (params?: {
  period?: string
  months?: number
}) => {
  const [data, setData] = useState<RevenueAnalytics[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRevenueAnalytics = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await backendApi.getRevenueAnalytics(params)
      if (response.success && response.data) {
        setData(response.data)
      } else {
        setError(handleApiError(response))
        setData([])
      }
    } catch (err) {
      console.error('Revenue analytics fetch error:', err)
      setError('Failed to fetch revenue analytics')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [params?.period, params?.months])

  useEffect(() => {
    fetchRevenueAnalytics()
  }, [fetchRevenueAnalytics])

  return {
    data,
    loading,
    error,
    refetch: fetchRevenueAnalytics
  }
}

// User Engagement Analytics Hook
export const useUserEngagementAnalytics = (params?: {
  days?: number
  tenantId?: string
}) => {
  const [data, setData] = useState<UserEngagementData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUserEngagement = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await backendApi.getUserEngagementAnalytics(params)
      if (response.success && response.data) {
        setData(response.data)
      } else {
        setError(handleApiError(response))
        setData(null)
      }
    } catch (err) {
      console.error('User engagement analytics fetch error:', err)
      setError('Failed to fetch user engagement analytics')
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [params?.days, params?.tenantId])

  useEffect(() => {
    fetchUserEngagement()
  }, [fetchUserEngagement])

  return {
    data,
    loading,
    error,
    refetch: fetchUserEngagement
  }
}

// Activity Logs Hook
export const useActivityLogs = (params?: {
  page?: number
  limit?: number
  tenantId?: string
  severity?: string
}) => {
  const [logs, setLogs] = useState<ActivityLogItem[]>([])
  const [pagination, setPagination] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchActivityLogs = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await backendApi.getActivityLogs(params)
      if (response.success && response.data) {
        setLogs(response.data.logs || [])
        setPagination(response.data.pagination || null)
      } else {
        setError(handleApiError(response))
        setLogs([])
        setPagination(null)
      }
    } catch (err) {
      console.error('Activity logs fetch error:', err)
      setError('Failed to fetch activity logs')
      setLogs([])
      setPagination(null)
    } finally {
      setLoading(false)
    }
  }, [params?.page, params?.limit, params?.tenantId, params?.severity])

  useEffect(() => {
    fetchActivityLogs()
  }, [fetchActivityLogs])

  return {
    logs,
    pagination,
    loading,
    error,
    refetch: fetchActivityLogs
  }
}

// Connection Status Hook
export const useConnectionStatus = () => {
  const [status, setStatus] = useState<{
    available: boolean
    latency?: number
    error?: string
  }>({ available: false })
  const [loading, setLoading] = useState(true)

  const checkConnection = useCallback(async () => {
    setLoading(true)
    try {
      const result = await backendApi.testConnection()
      setStatus(result)
    } catch (error) {
      setStatus({
        available: false,
        error: error instanceof Error ? error.message : 'Connection test failed'
      })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkConnection()
    
    // Check connection every 30 seconds
    const interval = setInterval(checkConnection, 30000)
    
    return () => clearInterval(interval)
  }, [checkConnection])

  return {
    status,
    loading,
    refetch: checkConnection
  }
}

// Account Management Hook
export const useAccountManagement = () => {
  const [loading, setLoading] = useState(false)

  const updateLoginId = useCallback(async (data: {
    newLoginId: string
    currentPassword: string
  }) => {
    setLoading(true)
    try {
      const response = await backendApi.updateLoginId(data)
      if (response.success) {
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (error) {
      console.error('Update login ID error:', error)
      return { success: false, error: 'Failed to update login ID' }
    } finally {
      setLoading(false)
    }
  }, [])

  const updatePassword = useCallback(async (data: {
    currentPassword: string
    newPassword: string
  }) => {
    setLoading(true)
    try {
      const response = await backendApi.updatePassword(data)
      if (response.success) {
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (error) {
      console.error('Update password error:', error)
      return { success: false, error: 'Failed to update password' }
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    updateLoginId,
    updatePassword
  }
}

// Export all hooks and utilities
export {
  backendApi,
  handleApiError,
  authUtils
}