"use client"

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient, type LoginCredentials, type AuthResponse, handleApiError } from './api-client'
import { toast } from 'sonner'

interface AuthState {
  user: AuthResponse['user'] | null
  isLoading: boolean
  isAuthenticated: boolean
  impersonating: boolean
  originalUser: AuthResponse['user'] | null
}

type UserRole = 'saas_owner' | 'school_admin' | 'teacher' | 'student' | 'parent'

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>
  logout: () => Promise<void>
  impersonate: (userId: string, reason: string) => Promise<boolean>
  stopImpersonation: () => Promise<void>
  hasRole: (roles: UserRole | UserRole[]) => boolean
  hasPermission: (permission: string) => boolean
  canAccessTenant: (tenantId: string) => boolean
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    impersonating: false,
    originalUser: null
  })
  const router = useRouter()

  // Initialize auth state on mount
  useEffect(() => {
    initializeAuth()
  }, [])
  
  // Auto-login in development mode for testing
  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && 
        process.env.NEXT_PUBLIC_MOCK_API === 'false' && 
        !state.isAuthenticated && 
        state.isLoading) {
      // Auto-login with SaaS owner credentials after a shorter delay
      const timer = setTimeout(() => {
        console.log('🚀 Starting auto-login...')
        login({
          loginId: 'abhinandmaurya',
          password: 'Abhi@1602'
        }).then(success => {
          if (success) {
            console.log('✅ Auto-login successful')
          } else {
            console.log('❌ Auto-login failed')
          }
        })
      }, 500) // Reduced delay
      
      return () => clearTimeout(timer)
    }
  }, [state.isAuthenticated, state.isLoading])

  const initializeAuth = async () => {
    try {
      const response = await apiClient.getCurrentUser()
      if (response.success && response.data?.user) {
        setState(prev => ({
          ...prev,
          user: response.data.user,
          isAuthenticated: true,
          isLoading: false
        }))
      } else {
        // In development with auto-login enabled, keep loading state
        if (process.env.NODE_ENV === 'development' && 
            process.env.NEXT_PUBLIC_MOCK_API === 'false') {
          // Keep loading state - auto-login will handle it
          setState(prev => ({
            ...prev,
            isLoading: true // Keep loading during auto-login
          }))
        } else {
          setState(prev => ({
            ...prev,
            isLoading: false
          }))
        }
      }
    } catch (error) {
      console.warn('Auth initialization failed:', error)
      // In development with auto-login enabled, keep loading state
      if (process.env.NODE_ENV === 'development' && 
          process.env.NEXT_PUBLIC_MOCK_API === 'false') {
        setState(prev => ({
          ...prev,
          isLoading: true // Keep loading during auto-login
        }))
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false
        }))
      }
    }
  }

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      setState(prev => ({ ...prev, isLoading: true }))
      
      const response = await apiClient.login(credentials)
      
      if (response.success && response.data?.user) {
        const { user } = response.data
        
        setState(prev => ({
          ...prev,
          user,
          isAuthenticated: true,
          isLoading: false
        }))

        toast.success(`Welcome back, ${user.firstName || user.email}!`)
        return true
      } else {
        toast.error(handleApiError(response.error) || 'Login failed')
        setState(prev => ({ ...prev, isLoading: false }))
        return false
      }
    } catch (error) {
      console.error('Login failed:', error)
      toast.error(handleApiError(error))
      setState(prev => ({ ...prev, isLoading: false }))
      return false
    }
  }

  const logout = async () => {
    try {
      await apiClient.logout()
    } catch (error) {
      console.error('Logout API call failed:', error)
    }
    
    setState({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      impersonating: false,
      originalUser: null
    })
    
    toast.success('Logged out successfully')
    router.push('/login')
  }

  const impersonate = async (userId: string, reason: string): Promise<boolean> => {
    // Impersonation feature not implemented in new API client
    toast.error('Impersonation feature is not available')
    return false
  }

  const stopImpersonation = async () => {
    // Impersonation feature not implemented in new API client
    toast.error('Impersonation feature is not available')
  }

  const hasRole = (roles: UserRole | UserRole[]): boolean => {
    if (!state.user) return false
    
    const userRole = state.user.role
    const allowedRoles = Array.isArray(roles) ? roles : [roles]
    
    return allowedRoles.includes(userRole)
  }

  const hasPermission = (permission: string): boolean => {
    if (!state.user) return false
    
    // SaaS Owner has all permissions
    if (state.user.role === 'saas_owner') return true
    
    return state.user.permissions?.includes(permission) || false
  }

  const canAccessTenant = (tenantId: string): boolean => {
    if (!state.user) return false
    
    // SaaS Owner can access all tenants
    if (state.user.role === 'saas_owner') return true
    
    // Others can only access their own tenant
    return state.user.tenantId === tenantId
  }

  const refreshUser = async () => {
    try {
      const response = await apiClient.getCurrentUser()
      if (response.success && response.data?.user) {
        setState(prev => ({
          ...prev,
          user: response.data.user
        }))
      }
    } catch (error) {
      console.error('Failed to refresh user:', error)
    }
  }

  const contextValue: AuthContextType = {
    ...state,
    login,
    logout,
    impersonate,
    stopImpersonation,
    hasRole,
    hasPermission,
    canAccessTenant,
    refreshUser
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Higher-order component for protecting routes
interface WithAuthOptions {
  requiredRoles?: UserRole[]
  requiredPermissions?: string[]
  redirectTo?: string
}

export function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithAuthOptions = {}
) {
  return function AuthenticatedComponent(props: P) {
    const auth = useAuth()
    const router = useRouter()
    
    useEffect(() => {
      if (!auth.isLoading) {
        if (!auth.isAuthenticated) {
          router.push(options.redirectTo || '/login')
          return
        }

        // Check role requirements
        if (options.requiredRoles && !auth.hasRole(options.requiredRoles)) {
          toast.error('You do not have permission to access this page')
          router.push('/dashboard')
          return
        }

        // Check permission requirements
        if (options.requiredPermissions) {
          const hasAllPermissions = options.requiredPermissions.every(
            permission => auth.hasPermission(permission)
          )
          if (!hasAllPermissions) {
            toast.error('You do not have sufficient permissions')
            router.push('/dashboard')
            return
          }
        }
      }
    }, [auth.isLoading, auth.isAuthenticated, router])

    if (auth.isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-indigo-600"></div>
        </div>
      )
    }

    if (!auth.isAuthenticated) {
      return null
    }

    return <WrappedComponent {...props} />
  }
}

// Hook for role-based conditional rendering
export function useRoleAccess() {
  const auth = useAuth()
  
  return {
    isSaasOwner: auth.hasRole('saas_owner'),
    isSchoolAdmin: auth.hasRole('school_admin'),
    isTeacher: auth.hasRole('teacher'),
    isParent: auth.hasRole('parent'),
    isStudent: auth.hasRole('student'),
    hasRole: auth.hasRole,
    hasPermission: auth.hasPermission,
    canAccessTenant: auth.canAccessTenant,
    user: auth.user,
    impersonating: auth.impersonating,
    originalUser: auth.originalUser
  }
}