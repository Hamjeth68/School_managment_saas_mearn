import { useState, useEffect, useCallback } from 'react'
import { 
  saasApi, 
  authUtils,
  handleApiError,
  type DashboardKPIs, 
  type School, 
  type CreateSchoolAdminRequest, 
  type LoginCredentials,
  type AuthResponse,
  type ApiResponse 
} from '@/lib/saas-api'

// Authentication Hook
export const useSaasAuth = () => {
  const [user, setUser] = useState<AuthResponse['user'] | null>(null)
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  const checkAuth = useCallback(async () => {
    try {
      const response = await saasApi.getCurrentUser()
      if (response.success && response.data?.user) {
        setUser(response.data.user)
        setAuthenticated(response.data.user.role === 'saas_owner')
      } else {
        setUser(null)
        setAuthenticated(false)
      }
    } catch (error) {
      setUser(null)
      setAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    setLoading(true)
    try {
      const response = await saasApi.login(credentials)
      if (response.success && response.data?.user) {
        setUser(response.data.user)
        setAuthenticated(response.data.user.role === 'saas_owner')
        return { success: true }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (error) {
      return { success: false, error: 'Login failed' }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await saasApi.logout()
    } finally {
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
      const response = await saasApi.getDashboardKPIs()
      if (response.success && response.data) {
        setData(response.data)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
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
      const response = await saasApi.getSchools(filters)
      if (response.success && response.data) {
        setSchools(response.data.schools || [])
        setPagination(response.data.pagination)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
      setError('Failed to fetch schools')
    } finally {
      setLoading(false)
    }
  }, [filters])

  const updateSchool = useCallback(async (schoolId: string, data: Partial<School>) => {
    try {
      const response = await saasApi.updateSchool(schoolId, data)
      if (response.success) {
        await fetchSchools() // Refetch to update the list
        return { success: true }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (err) {
      return { success: false, error: 'Failed to update school' }
    }
  }, [fetchSchools])

  const bulkUpdate = useCallback(async (
    schoolIds: string[], 
    operation: 'activate' | 'suspend' | 'delete' | 'changePlan',
    data?: any
  ) => {
    try {
      const response = await saasApi.bulkUpdateSchools(schoolIds, operation, data)
      if (response.success) {
        await fetchSchools() // Refetch to update the list
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (err) {
      return { success: false, error: 'Bulk operation failed' }
    }
  }, [fetchSchools])

  useEffect(() => {
    fetchSchools()
  }, [fetchSchools])

  return {
    schools,
    pagination,
    loading,
    error,
    refetch: fetchSchools,
    updateSchool,
    bulkUpdate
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
      const response = await saasApi.getSchool(schoolId)
      if (response.success && response.data) {
        setSchool(response.data)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
      setError('Failed to fetch school details')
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

// School Admin Creation Hook
export const useCreateSchoolAdmin = () => {
  const [loading, setLoading] = useState(false)

  const createSchoolAdmin = useCallback(async (data: CreateSchoolAdminRequest) => {
    setLoading(true)
    
    try {
      const response = await saasApi.createSchoolAdmin(data)
      if (response.success) {
        return { success: true, data: response.data }
      } else {
        return { success: false, error: handleApiError(response) }
      }
    } catch (err) {
      return { success: false, error: 'Failed to create school admin' }
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    createSchoolAdmin,
    loading
  }
}

// Revenue Analytics Hook
export const useRevenueAnalytics = (params?: {
  period?: 'month' | 'quarter' | 'year'
  months?: number
}) => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAnalytics = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await saasApi.getRevenueAnalytics(params)
      if (response.success && response.data) {
        setData(response.data)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
      setError('Failed to fetch revenue analytics')
    } finally {
      setLoading(false)
    }
  }, [params])

  useEffect(() => {
    fetchAnalytics()
  }, [fetchAnalytics])

  return {
    data,
    loading,
    error,
    refetch: fetchAnalytics
  }
}

// Activity Logs Hook
export const useActivityLogs = (params?: {
  page?: number
  limit?: number
  tenantId?: string
  severity?: string
}) => {
  const [logs, setLogs] = useState<any[]>([])
  const [pagination, setPagination] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchLogs = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await saasApi.getActivityLogs(params)
      if (response.success && response.data) {
        setLogs(response.data.logs || [])
        setPagination(response.data.pagination)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
      setError('Failed to fetch activity logs')
    } finally {
      setLoading(false)
    }
  }, [params])

  useEffect(() => {
    fetchLogs()
  }, [fetchLogs])

  return {
    logs,
    pagination,
    loading,
    error,
    refetch: fetchLogs
  }
}

// Platform Stats Hook
export const usePlatformStats = () => {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStats = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await saasApi.getPlatformStats()
      if (response.success && response.data) {
        setStats(response.data)
      } else {
        setError(handleApiError(response))
      }
    } catch (err) {
      setError('Failed to fetch platform statistics')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  return {
    stats,
    loading,
    error,
    refetch: fetchStats
  }
}

// Connection Test Hook
export const useConnectionTest = () => {
  const [connected, setConnected] = useState(false)
  const [loading, setLoading] = useState(true)

  const testConnection = useCallback(async () => {
    setLoading(true)
    try {
      const result = await saasApi.testConnection()
      setConnected(result)
    } catch {
      setConnected(false)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    testConnection()
  }, [testConnection])

  return {
    connected,
    loading,
    testConnection
  }
}