import { useState, useEffect, useCallback } from 'react'

// Backend API configuration
const API_BASE_URL = 'http://localhost:5000'

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  status: number
}

interface UseBackendConnectionOptions {
  autoConnect?: boolean
  onError?: (error: string) => void
  onSuccess?: (data: any) => void
}

export const useBackendConnection = (options: UseBackendConnectionOptions = {}) => {
  const [connected, setConnected] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [serverInfo, setServerInfo] = useState<any>(null)

  const { autoConnect = true, onError, onSuccess } = options

  // Generic API call function
  const callApi = useCallback(async <T = any>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> => {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...options.headers,
        },
        credentials: 'include',
        ...options,
      })

      const data = await response.json()
      
      const result: ApiResponse<T> = {
        success: response.ok,
        data: response.ok ? data : undefined,
        error: !response.ok ? data.message || `HTTP ${response.status}` : undefined,
        status: response.status
      }

      if (result.success && onSuccess) {
        onSuccess(result.data)
      } else if (!result.success && onError) {
        onError(result.error || 'Unknown error')
      }

      return result
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Network error'
      const result: ApiResponse<T> = {
        success: false,
        error,
        status: 0
      }
      
      if (onError) {
        onError(error)
      }
      
      return result
    }
  }, [onError, onSuccess])

  // Test connection to backend
  const testConnection = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const healthResponse = await callApi('/health')
      const rootResponse = await callApi('/')

      if (healthResponse.success || rootResponse.success) {
        setConnected(true)
        setServerInfo({
          health: healthResponse.data,
          info: rootResponse.data,
          timestamp: new Date().toISOString()
        })
      } else {
        setConnected(false)
        setError('Backend server is not responding')
      }
    } catch (err) {
      setConnected(false)
      setError(err instanceof Error ? err.message : 'Connection failed')
    } finally {
      setLoading(false)
    }
  }, [callApi])

  // API endpoint shortcuts
  const api = {
    // Students
    students: {
      list: (params?: Record<string, any>) => callApi('/api/students', { 
        method: 'GET',
        ...(params && { body: JSON.stringify(params) })
      }),
      search: (query?: string) => callApi(`/api/students/search${query ? `?q=${encodeURIComponent(query)}` : ''}`),
      analytics: () => callApi('/api/students/analytics'),
      create: (data: any) => callApi('/api/students', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    },

    // Teachers
    teachers: {
      list: (params?: Record<string, any>) => callApi('/api/teachers'),
      search: (query?: string) => callApi(`/api/teachers/search${query ? `?q=${encodeURIComponent(query)}` : ''}`),
      analytics: () => callApi('/api/teachers/analytics'),
      create: (data: any) => callApi('/api/teachers', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    },

    // Academic
    academic: {
      grades: () => callApi('/api/academic/grades'),
      subjects: () => callApi('/api/academic/subjects'),
      classes: () => callApi('/api/academic/classes'),
      curriculum: () => callApi('/api/academic/curriculum'),
      calendarEvents: () => callApi('/api/academic/calendar/events'),
      analytics: {
        grades: () => callApi('/api/academic/analytics/grades'),
        curriculum: () => callApi('/api/academic/analytics/curriculum'),
      }
    },

    // Fees
    fees: {
      templates: () => callApi('/api/fees/templates'),
      components: () => callApi('/api/fees/components'),
      payments: () => callApi('/api/fees/payments'),
      analytics: () => callApi('/api/fees/analytics'),
      outstanding: () => callApi('/api/fees/outstanding'),
    },

    // HR
    hr: {
      overview: () => callApi('/api/hr/overview'),
      employees: () => callApi('/api/hr/employees'),
      departments: () => callApi('/api/hr/departments'),
      positions: () => callApi('/api/hr/positions'),
      leaves: () => callApi('/api/hr/leaves'),
    },

    // Attendance
    attendance: {
      records: () => callApi('/api/attendance/records'),
      summary: () => callApi('/api/attendance/summary'),
      sync: () => callApi('/api/attendance/sync'),
    }
  }

  // Auto-connect on mount
  useEffect(() => {
    if (autoConnect) {
      testConnection()
    }
  }, [autoConnect, testConnection])

  return {
    connected,
    loading,
    error,
    serverInfo,
    testConnection,
    callApi,
    api,
    baseUrl: API_BASE_URL
  }
}

// Specialized hooks for different modules
export const useStudentsApi = () => {
  const { api, connected, loading, error } = useBackendConnection()
  return { ...api.students, connected, loading, error }
}

export const useTeachersApi = () => {
  const { api, connected, loading, error } = useBackendConnection()
  return { ...api.teachers, connected, loading, error }
}

export const useAcademicApi = () => {
  const { api, connected, loading, error } = useBackendConnection()
  return { ...api.academic, connected, loading, error }
}

export const useFeesApi = () => {
  const { api, connected, loading, error } = useBackendConnection()
  return { ...api.fees, connected, loading, error }
}

export const useHRApi = () => {
  const { api, connected, loading, error } = useBackendConnection()
  return { ...api.hr, connected, loading, error }
}

export const useAttendanceApi = () => {
  const { api, connected, loading, error } = useBackendConnection()
  return { ...api.attendance, connected, loading, error }
}