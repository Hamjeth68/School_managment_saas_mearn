"use client"

import { useEffect, useRef, useState, useCallback } from 'react'
import { io, Socket } from 'socket.io-client'
import { toast } from 'sonner'
import { useAuth } from '@/lib/backend-auth-context';

interface RealtimeEvent {
  type: string
  data: any
  timestamp: string
  message?: string
}

interface DashboardData {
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
  connectedUsers: number
  connectedTenants: number
  timestamp: string
}

interface ConnectionStats {
  connectedUsers: number
  connectedTenants: number
  adminSockets: number
  timestamp: string
}

interface UseRealtimeOptions {
  autoConnect?: boolean
  enableNotifications?: boolean
  onTenantCreated?: (data: any) => void
  onTenantUpdated?: (data: any) => void
  onTenantDeleted?: (data: any) => void
  onDashboardUpdate?: (data: DashboardData) => void
  onConnectionStatsUpdate?: (data: ConnectionStats) => void
}

export function useRealtime(options: UseRealtimeOptions = {}) {
  const {
    autoConnect = true,
    enableNotifications = true,
    onTenantCreated,
    onTenantUpdated,
    onTenantDeleted,
    onDashboardUpdate,
    onConnectionStatsUpdate
  } = options

  const socketRef = useRef<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectionError, setConnectionError] = useState<string | null>(null)
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [connectionStats, setConnectionStats] = useState<ConnectionStats | null>(null)
  
  // Use real auth context
  const { user, isAuthenticated } = useAuth()

  const connect = useCallback(() => {
    if (socketRef.current?.connected || !isAuthenticated || !user) {
      return
    }

    // Skip real connection in mock mode
    if (process.env.NEXT_PUBLIC_MOCK_API === 'true') {
      setIsConnected(true)
      setIsConnecting(false)
      setConnectionError(null)
      
      // Simulate dashboard data in mock mode
      setTimeout(() => {
        const mockDashboardData: DashboardData = {
          mrr: 15750,
          arr: 189000,
          totalSchools: 3,
          activeSchools: 3,
          newSchoolsLast30Days: 1,
          totalUsers: 2576,
          activeUsers: 2234,
          adminUsers: 6,
          teacherUsers: 75,
          studentUsers: 1350,
          parentUsers: 1145,
          subscriptionBreakdown: {
            basic: 1,
            standard: 1,
            premium: 1
          },
          connectedUsers: 12,
          connectedTenants: 3,
          timestamp: new Date().toISOString()
        }
        setDashboardData(mockDashboardData)
        onDashboardUpdate?.(mockDashboardData)
        
        const mockStats: ConnectionStats = {
          connectedUsers: 12,
          connectedTenants: 3,
          adminSockets: 2,
          timestamp: new Date().toISOString()
        }
        setConnectionStats(mockStats)
        onConnectionStatsUpdate?.(mockStats)
      }, 1000)
      
      return
    }

    setIsConnecting(true)
    setConnectionError(null)

    const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000', {
      transports: ['websocket', 'polling'],
      upgrade: true,
      rememberUpgrade: true,
      timeout: 15000,
      forceNew: false,
      autoConnect: false
    })

    socketRef.current = socket

    // Connection event handlers
    socket.on('connect', () => {
      setIsConnected(true)
      setIsConnecting(false)
      setConnectionError(null)

      // Authenticate with the server using real user data
      socket.emit('authenticate', { user: {
        sub: user.id,
        role: user.role,
        tenantId: user.tenantId,
        firstName: user.firstName,
        lastName: user.lastName,
        permissions: user.permissions
      }})
    })

    socket.on('disconnect', (reason) => {
      setIsConnected(false)
      setIsConnecting(false)
    })

    socket.on('connect_error', (error) => {
      setIsConnected(false)
      setIsConnecting(false)
      setConnectionError(error.message)
    })

    // Authentication responses
    socket.on('authenticated', (data) => {
      if (enableNotifications) {
        toast.success('🔄 Real-time updates connected', {
          description: 'You will now receive live updates'
        })
      }

      // Subscribe to updates
      socket.emit('subscribe_dashboard_updates')
    })

    socket.on('authentication_error', (error) => {
      setConnectionError(error.error)
    })

    // Dashboard updates
    socket.on('dashboard_data', (data: DashboardData) => {
      setDashboardData(data)
      onDashboardUpdate?.(data)
    })

    socket.on('dashboard_update', (data: DashboardData) => {
      setDashboardData(data)
      onDashboardUpdate?.(data)
    })

    // Connection statistics
    socket.on('connection_stats', (data: ConnectionStats) => {
      setConnectionStats(data)
      onConnectionStatsUpdate?.(data)
    })

    // Tenant events
    socket.on('tenant_created', (event: RealtimeEvent) => {
      if (enableNotifications) {
        toast.success('🏫 New School Created', {
          description: event.message || `${event.data.displayName} has been added`
        })
      }
      
      onTenantCreated?.(event.data)
    })

    socket.on('tenant_updated', (event: RealtimeEvent) => {
      if (enableNotifications) {
        toast.info('📝 School Updated', {
          description: event.message || `${event.data.displayName} has been updated`
        })
      }
      
      onTenantUpdated?.(event.data)
    })

    socket.on('tenant_deleted', (event: RealtimeEvent) => {
      if (enableNotifications) {
        toast.error('🗑️ School Deleted', {
          description: event.message || `${event.data.displayName} has been removed`
        })
      }
      
      onTenantDeleted?.(event.data)
    })

    // User activity events
    socket.on('user_activity', (event: RealtimeEvent) => {
      // Handle user activity notifications if needed
    })

    // System alerts
    socket.on('system_alert', (alert: {
      type: 'info' | 'warning' | 'error' | 'success'
      title: string
      message: string
      timestamp: string
    }) => {
      
      if (enableNotifications) {
        switch (alert.type) {
          case 'success':
            toast.success(alert.title, { description: alert.message })
            break
          case 'error':
            toast.error(alert.title, { description: alert.message })
            break
          case 'warning':
            toast.warning(alert.title, { description: alert.message })
            break
          default:
            toast.info(alert.title, { description: alert.message })
        }
      }
    })

    // Connect the socket
    socket.connect()
  }, [enableNotifications, onTenantCreated, onTenantUpdated, onTenantDeleted, onDashboardUpdate, onConnectionStatsUpdate, isAuthenticated, user])

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect()
      socketRef.current = null
      setIsConnected(false)
      setIsConnecting(false)
    }
  }, [])

  const emit = useCallback((event: string, data?: any) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit(event, data)
    }
  }, [])

  // Auto-connect on mount only when authenticated
  useEffect(() => {
    if (autoConnect && isAuthenticated && user) {
      connect()
    } else if (!isAuthenticated) {
      disconnect()
    }

    return () => {
      disconnect()
    }
  }, [autoConnect, isAuthenticated, user, connect, disconnect])

  // Utility functions
  const subscribeTenantUpdates = useCallback((tenantId: string) => {
    emit('subscribe_tenant_updates', tenantId)
  }, [emit])

  const requestDashboardUpdate = useCallback(() => {
    emit('subscribe_dashboard_updates')
  }, [emit])

  return {
    // Connection state
    isConnected,
    isConnecting,
    connectionError,
    
    // Connection management
    connect,
    disconnect,
    emit,
    
    // Data
    dashboardData,
    connectionStats,
    
    // Utilities
    subscribeTenantUpdates,
    requestDashboardUpdate,
    
    // Direct socket access if needed
    socket: socketRef.current
  }
}