"use client"

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth as useBackendAuth } from '@/hooks/use-backend-api'
import type { LoginCredentials, AuthResponse } from '@/lib/backend-api'
import { useToast } from '@/components/ui/use-toast'

interface AuthState {
  user: AuthResponse['user'] | null
  loading: boolean
  authenticated: boolean
}

type UserRole = 'saas_owner' | 'school_admin' | 'teacher' | 'student' | 'parent'

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>
  logout: () => Promise<void>
  hasRole: (roles: UserRole | UserRole[]) => boolean
  hasPermission: (permission: string) => boolean
  canAccessTenant: (tenantId: string) => boolean
  refreshUser: () => Promise<void>
}

const BackendAuthContext = createContext<AuthContextType | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export function BackendAuthProvider({ children }: AuthProviderProps) {
  const router = useRouter()
  const { toast } = useToast()
  
  // Use the backend auth hook
  const {
    user,
    loading,
    authenticated,
    login: backendLogin,
    logout: backendLogout,
    checkAuth
  } = useBackendAuth()

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      const result = await backendLogin(credentials)
      
      if (result.success) {
        toast({
          title: "Welcome back!",
          description: `Logged in as ${user?.firstName || user?.email || credentials.loginId}`,
        })
        return true
      } else {
        toast({
          title: "Login Failed",
          description: result.error || 'Please check your credentials and try again.',
          variant: "destructive"
        })
        return false
      }
    } catch (error) {
      toast({
        title: "Login Error",
        description: 'An unexpected error occurred. Please try again.',
        variant: "destructive"
      })
      return false
    }
  }

  const logout = async () => {
    try {
      await backendLogout()
      toast({
        title: "Logged out",
        description: 'You have been successfully logged out.',
      })
      router.push('/login')
    } catch (error) {
      // Even if logout API fails, clear local state
      toast({
        title: "Logged out",
        description: 'Session ended.',
      })
      router.push('/login')
    }
  }

  const hasRole = (roles: UserRole | UserRole[]): boolean => {
    if (!user) return false
    
    const userRole = user.role
    const allowedRoles = Array.isArray(roles) ? roles : [roles]
    
    return allowedRoles.includes(userRole as UserRole)
  }

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    
    // SaaS Owner has all permissions
    if (user.role === 'saas_owner') return true
    
    return user.permissions?.includes(permission) || false
  }

  const canAccessTenant = (tenantId: string): boolean => {
    if (!user) return false
    
    // SaaS Owner can access all tenants
    if (user.role === 'saas_owner') return true
    
    // Others can only access their own tenant
    return user.tenantId === tenantId
  }

  const refreshUser = async () => {
    await checkAuth()
  }

  // Auto-redirect authenticated users away from login page
  useEffect(() => {
    if (authenticated && !loading) {
      const currentPath = window.location.pathname
      if (currentPath === '/login') {
        router.push('/dashboard')
      }
    }
  }, [authenticated, loading, router])

  const contextValue: AuthContextType = {
    user,
    loading,
    authenticated,
    login,
    logout,
    hasRole,
    hasPermission,
    canAccessTenant,
    refreshUser
  }

  return (
    <BackendAuthContext.Provider value={contextValue}>
      {children}
    </BackendAuthContext.Provider>
  )
}

export function useBackendAuthContext() {
  const context = useContext(BackendAuthContext)
  if (!context) {
    throw new Error('useBackendAuthContext must be used within a BackendAuthProvider')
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
    const auth = useBackendAuthContext()
    const router = useRouter()
    const { toast } = useToast()
    
    useEffect(() => {
      if (!auth.loading) {
        if (!auth.authenticated) {
          router.push(options.redirectTo || '/login')
          return
        }

        // Check role requirements
        if (options.requiredRoles && !auth.hasRole(options.requiredRoles)) {
          toast({
            title: "Access Denied",
            description: 'You do not have permission to access this page',
            variant: "destructive"
          })
          router.push('/dashboard')
          return
        }

        // Check permission requirements
        if (options.requiredPermissions) {
          const hasAllPermissions = options.requiredPermissions.every(
            permission => auth.hasPermission(permission)
          )
          if (!hasAllPermissions) {
            toast({
              title: "Access Denied",
              description: 'You do not have sufficient permissions',
              variant: "destructive"
            })
            router.push('/dashboard')
            return
          }
        }
      }
    }, [auth.loading, auth.authenticated, router, toast])

    if (auth.loading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )
    }

    if (!auth.authenticated) {
      return null
    }

    return <WrappedComponent {...props} />
  }
}

// Hook for role-based conditional rendering
export function useRoleAccess() {
  const auth = useBackendAuthContext()
  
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
    loading: auth.loading,
    authenticated: auth.authenticated
  }
}

// Export the hook with the same name for easier migration
export { useBackendAuthContext as useAuth }
