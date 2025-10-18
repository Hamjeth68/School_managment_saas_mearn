"use client"

import { useAuthStore } from "@/lib/store/auth-store"

// Fee management permissions
export const FeePermissions = {
  // View permissions
  VIEW_FEE_DASHBOARD: "fee:view:dashboard",
  VIEW_STUDENT_FEES: "fee:view:student_fees",
  VIEW_PAYMENT_HISTORY: "fee:view:payment_history",
  VIEW_FEE_REPORTS: "fee:view:reports",
  
  // Fee structure permissions
  CREATE_FEE_TEMPLATE: "fee:create:template",
  EDIT_FEE_TEMPLATE: "fee:edit:template",
  DELETE_FEE_TEMPLATE: "fee:delete:template",
  ACTIVATE_FEE_TEMPLATE: "fee:activate:template",
  
  // Payment permissions
  RECORD_PAYMENT: "fee:record:payment",
  EDIT_PAYMENT: "fee:edit:payment",
  DELETE_PAYMENT: "fee:delete:payment",
  VERIFY_PAYMENT: "fee:verify:payment",
  REFUND_PAYMENT: "fee:refund:payment",
  
  // Adjustment permissions
  APPLY_DISCOUNT: "fee:apply:discount",
  APPLY_WAIVER: "fee:apply:waiver",
  APPLY_LATE_FEE: "fee:apply:late_fee",
  WAIVE_LATE_FEE: "fee:waive:late_fee",
  ADD_ADDITIONAL_FEE: "fee:add:additional_fee",
  
  // Administrative permissions
  GENERATE_FEE_REPORTS: "fee:generate:reports",
  EXPORT_FEE_DATA: "fee:export:data",
  MANAGE_FEE_SETTINGS: "fee:manage:settings",
  VIEW_FINANCIAL_ANALYTICS: "fee:view:analytics",
  
  // Collection permissions
  MANAGE_FEE_COLLECTION: "fee:manage:collection",
  RECONCILE_PAYMENTS: "fee:reconcile:payments",
  MANAGE_BANK_DEPOSITS: "fee:manage:bank_deposits"
} as const

// Role-based permission mapping
export const RolePermissions = {
  admin: [
    // All permissions for admin
    ...Object.values(FeePermissions)
  ],
  
  principal: [
    FeePermissions.VIEW_FEE_DASHBOARD,
    FeePermissions.VIEW_STUDENT_FEES,
    FeePermissions.VIEW_PAYMENT_HISTORY,
    FeePermissions.VIEW_FEE_REPORTS,
    FeePermissions.CREATE_FEE_TEMPLATE,
    FeePermissions.EDIT_FEE_TEMPLATE,
    FeePermissions.ACTIVATE_FEE_TEMPLATE,
    FeePermissions.APPLY_DISCOUNT,
    FeePermissions.APPLY_WAIVER,
    FeePermissions.WAIVE_LATE_FEE,
    FeePermissions.GENERATE_FEE_REPORTS,
    FeePermissions.VIEW_FINANCIAL_ANALYTICS,
    FeePermissions.MANAGE_FEE_SETTINGS
  ],
  
  accountant: [
    FeePermissions.VIEW_FEE_DASHBOARD,
    FeePermissions.VIEW_STUDENT_FEES,
    FeePermissions.VIEW_PAYMENT_HISTORY,
    FeePermissions.VIEW_FEE_REPORTS,
    FeePermissions.RECORD_PAYMENT,
    FeePermissions.EDIT_PAYMENT,
    FeePermissions.VERIFY_PAYMENT,
    FeePermissions.REFUND_PAYMENT,
    FeePermissions.APPLY_DISCOUNT,
    FeePermissions.APPLY_LATE_FEE,
    FeePermissions.ADD_ADDITIONAL_FEE,
    FeePermissions.GENERATE_FEE_REPORTS,
    FeePermissions.EXPORT_FEE_DATA,
    FeePermissions.MANAGE_FEE_COLLECTION,
    FeePermissions.RECONCILE_PAYMENTS,
    FeePermissions.MANAGE_BANK_DEPOSITS
  ],
  
  teacher: [
    FeePermissions.VIEW_STUDENT_FEES,
    FeePermissions.VIEW_PAYMENT_HISTORY
  ],
  
  staff: [
    FeePermissions.VIEW_STUDENT_FEES,
    FeePermissions.RECORD_PAYMENT
  ],
  
  parent: [
    FeePermissions.VIEW_STUDENT_FEES,
    FeePermissions.VIEW_PAYMENT_HISTORY
  ],
  
  student: [
    FeePermissions.VIEW_STUDENT_FEES,
    FeePermissions.VIEW_PAYMENT_HISTORY
  ]
} as const

// Permission checking hooks and utilities
export function useHasPermission(permission: string): boolean {
  const { user } = useAuthStore()
  
  if (!user || !user.role) {
    return false
  }
  
  const userPermissions = RolePermissions[user.role as keyof typeof RolePermissions] || []
  return userPermissions.includes(permission)
}

export function useHasAnyPermission(permissions: string[]): boolean {
  const { user } = useAuthStore()
  
  if (!user || !user.role) {
    return false
  }
  
  const userPermissions = RolePermissions[user.role as keyof typeof RolePermissions] || []
  return permissions.some(permission => userPermissions.includes(permission))
}

export function useHasAllPermissions(permissions: string[]): boolean {
  const { user } = useAuthStore()
  
  if (!user || !user.role) {
    return false
  }
  
  const userPermissions = RolePermissions[user.role as keyof typeof RolePermissions] || []
  return permissions.every(permission => userPermissions.includes(permission))
}

// Permission-based component wrapper
interface PermissionWrapperProps {
  permission?: string
  permissions?: string[]
  requireAll?: boolean
  fallback?: React.ReactNode
  children: React.ReactNode
}

export function PermissionWrapper({ 
  permission, 
  permissions = [], 
  requireAll = false, 
  fallback = null, 
  children 
}: PermissionWrapperProps) {
  const { user } = useAuthStore()
  
  if (!user || !user.role) {
    return <>{fallback}</>
  }
  
  const userPermissions = RolePermissions[user.role as keyof typeof RolePermissions] || []
  
  let hasPermission = false
  
  if (permission) {
    hasPermission = userPermissions.includes(permission)
  } else if (permissions.length > 0) {
    if (requireAll) {
      hasPermission = permissions.every(p => userPermissions.includes(p))
    } else {
      hasPermission = permissions.some(p => userPermissions.includes(p))
    }
  }
  
  return hasPermission ? <>{children}</> : <>{fallback}</>
}

// Fee operation security wrapper
export function withFeePermission<T extends Record<string, any>>(
  permission: string,
  operation: (params: T) => Promise<any>
) {
  return async (params: T) => {
    const { user } = useAuthStore.getState()
    
    if (!user || !user.role) {
      throw new Error("Authentication required")
    }
    
    const userPermissions = RolePermissions[user.role as keyof typeof RolePermissions] || []
    
    if (!userPermissions.includes(permission)) {
      throw new Error(`Insufficient permissions. Required: ${permission}`)
    }
    
    return operation(params)
  }
}

// Audit logging for fee operations
export function logFeeOperation(
  operation: string,
  entityId: string,
  details: Record<string, any> = {}
) {
  const { user } = useAuthStore.getState()
  
  const auditLog = {
    timestamp: new Date().toISOString(),
    userId: user?.id || "unknown",
    userRole: user?.role || "unknown",
    operation,
    entityId,
    details,
    ipAddress: "unknown", // Would be populated from request in real implementation
    userAgent: navigator.userAgent
  }
  
  // In a real implementation, this would send to an audit service
  console.log("Fee Operation Audit:", auditLog)
  
  // Store in local storage for demo purposes
  const existingLogs = JSON.parse(localStorage.getItem("feeAuditLogs") || "[]")
  existingLogs.push(auditLog)
  
  // Keep only last 1000 logs
  if (existingLogs.length > 1000) {
    existingLogs.splice(0, existingLogs.length - 1000)
  }
  
  localStorage.setItem("feeAuditLogs", JSON.stringify(existingLogs))
}

// Fee data encryption/decryption utilities (simplified for demo)
export function encryptSensitiveData(data: any): string {
  // In a real implementation, this would use proper encryption
  return btoa(JSON.stringify(data))
}

export function decryptSensitiveData(encryptedData: string): any {
  // In a real implementation, this would use proper decryption
  try {
    return JSON.parse(atob(encryptedData))
  } catch {
    return null
  }
}

// Secure fee data access wrapper
export function secureAccess<T>(
  permission: string,
  data: T,
  sanitizer?: (data: T) => Partial<T>
): Partial<T> | null {
  const { user } = useAuthStore.getState()
  
  if (!user || !user.role) {
    return null
  }
  
  const userPermissions = RolePermissions[user.role as keyof typeof RolePermissions] || []
  
  if (!userPermissions.includes(permission)) {
    return null
  }
  
  // Apply role-based data sanitization
  if (sanitizer) {
    return sanitizer(data)
  }
  
  // Default sanitization based on role
  if (user.role === "parent" || user.role === "student") {
    // Parents and students should only see their own data
    return data // In real implementation, would filter based on student relationship
  }
  
  return data
}
