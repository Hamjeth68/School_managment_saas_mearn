import type { UserRole } from '@/types/auth'

export interface Permission {
  resource: string
  action: 'create' | 'read' | 'update' | 'delete' | 'export' | 'import'
  conditions?: Record<string, any>
}

export interface RolePermissions {
  [key: string]: Permission[]
}

// Define granular permissions for each role
export const ROLE_PERMISSIONS: RolePermissions = {
  admin: [
    // Students
    { resource: 'students', action: 'create' },
    { resource: 'students', action: 'read' },
    { resource: 'students', action: 'update' },
    { resource: 'students', action: 'delete' },
    { resource: 'students', action: 'export' },
    { resource: 'students', action: 'import' },
    
    // Teachers
    { resource: 'teachers', action: 'create' },
    { resource: 'teachers', action: 'read' },
    { resource: 'teachers', action: 'update' },
    { resource: 'teachers', action: 'delete' },
    
    // Classes
    { resource: 'classes', action: 'create' },
    { resource: 'classes', action: 'read' },
    { resource: 'classes', action: 'update' },
    { resource: 'classes', action: 'delete' },
    
    // Attendance
    { resource: 'attendance', action: 'create' },
    { resource: 'attendance', action: 'read' },
    { resource: 'attendance', action: 'update' },
    { resource: 'attendance', action: 'delete' },
    
    // Assignments
    { resource: 'assignments', action: 'create' },
    { resource: 'assignments', action: 'read' },
    { resource: 'assignments', action: 'update' },
    { resource: 'assignments', action: 'delete' },
    
    // Exams
    { resource: 'exams', action: 'create' },
    { resource: 'exams', action: 'read' },
    { resource: 'exams', action: 'update' },
    { resource: 'exams', action: 'delete' },
    
    // Fees
    { resource: 'fees', action: 'create' },
    { resource: 'fees', action: 'read' },
    { resource: 'fees', action: 'update' },
    { resource: 'fees', action: 'delete' },
    
    // Reports
    { resource: 'reports', action: 'read' },
    { resource: 'reports', action: 'export' },
    
    // Analytics
    { resource: 'analytics', action: 'read' },
    
    // System
    { resource: 'system', action: 'read' },
    { resource: 'system', action: 'update' },
    
    // Audit logs
    { resource: 'audit_logs', action: 'read' },
  ],
  
  teacher: [
    // Students (limited to assigned classes)
    { resource: 'students', action: 'read', conditions: { assignedClasses: true } },
    { resource: 'students', action: 'update', conditions: { assignedClasses: true, fields: ['academic', 'attendance'] } },
    
    // Classes (only assigned)
    { resource: 'classes', action: 'read', conditions: { assigned: true } },
    { resource: 'classes', action: 'update', conditions: { assigned: true } },
    
    // Attendance
    { resource: 'attendance', action: 'create', conditions: { assignedClasses: true } },
    { resource: 'attendance', action: 'read', conditions: { assignedClasses: true } },
    { resource: 'attendance', action: 'update', conditions: { assignedClasses: true } },
    
    // Assignments
    { resource: 'assignments', action: 'create', conditions: { assignedClasses: true } },
    { resource: 'assignments', action: 'read', conditions: { assignedClasses: true } },
    { resource: 'assignments', action: 'update', conditions: { assignedClasses: true } },
    { resource: 'assignments', action: 'delete', conditions: { assignedClasses: true } },
    
    // Exams
    { resource: 'exams', action: 'create', conditions: { assignedClasses: true } },
    { resource: 'exams', action: 'read', conditions: { assignedClasses: true } },
    { resource: 'exams', action: 'update', conditions: { assignedClasses: true } },
    { resource: 'exams', action: 'delete', conditions: { assignedClasses: true } },
    
    // Reports (limited)
    { resource: 'reports', action: 'read', conditions: { assignedClasses: true } },
    { resource: 'reports', action: 'export', conditions: { assignedClasses: true } },
    
    // Analytics (limited)
    { resource: 'analytics', action: 'read', conditions: { assignedClasses: true } },
    
    // Messaging
    { resource: 'messaging', action: 'create' },
    { resource: 'messaging', action: 'read' },
  ],
  
  student: [
    // Own profile
    { resource: 'students', action: 'read', conditions: { ownRecord: true } },
    { resource: 'students', action: 'update', conditions: { ownRecord: true, fields: ['contact', 'preferences'] } },
    
    // Own attendance
    { resource: 'attendance', action: 'read', conditions: { ownRecord: true } },
    
    // Own assignments
    { resource: 'assignments', action: 'read', conditions: { ownRecord: true } },
    { resource: 'assignments', action: 'update', conditions: { ownRecord: true, fields: ['submission'] } },
    
    // Own exams
    { resource: 'exams', action: 'read', conditions: { ownRecord: true } },
    
    // Own fees
    { resource: 'fees', action: 'read', conditions: { ownRecord: true } },
    
    // Messaging
    { resource: 'messaging', action: 'create', conditions: { toTeachers: true } },
    { resource: 'messaging', action: 'read', conditions: { ownMessages: true } },
  ],
  
  parent: [
    // Children's records
    { resource: 'students', action: 'read', conditions: { childrenOnly: true } },
    
    // Children's attendance
    { resource: 'attendance', action: 'read', conditions: { childrenOnly: true } },
    
    // Children's assignments
    { resource: 'assignments', action: 'read', conditions: { childrenOnly: true } },
    
    // Children's exams
    { resource: 'exams', action: 'read', conditions: { childrenOnly: true } },
    
    // Children's fees
    { resource: 'fees', action: 'read', conditions: { childrenOnly: true } },
    { resource: 'fees', action: 'update', conditions: { childrenOnly: true, fields: ['payment'] } },
    
    // Messaging
    { resource: 'messaging', action: 'create', conditions: { toTeachers: true } },
    { resource: 'messaging', action: 'read', conditions: { ownMessages: true } },
  ],
}

export class PermissionService {
  /**
   * Check if user has permission for a specific action
   */
  hasPermission(
    userRole: UserRole,
    resource: string,
    action: string,
    context?: Record<string, any>
  ): boolean {
    const rolePermissions = ROLE_PERMISSIONS[userRole] || []
    
    const permission = rolePermissions.find(
      p => p.resource === resource && p.action === action
    )
    
    if (!permission) {
      return false
    }
    
    // Check conditions if they exist
    if (permission.conditions && context) {
      return this.checkConditions(permission.conditions, context)
    }
    
    return true
  }

  /**
   * Get all permissions for a role
   */
  getRolePermissions(userRole: UserRole): Permission[] {
    return ROLE_PERMISSIONS[userRole] || []
  }

  /**
   * Check if user can access specific fields
   */
  canAccessFields(
    userRole: UserRole,
    resource: string,
    action: string,
    fields: string[],
    context?: Record<string, any>
  ): string[] {
    const permission = this.getPermission(userRole, resource, action)
    
    if (!permission) {
      return []
    }
    
    // If no field restrictions, allow all
    if (!permission.conditions?.fields) {
      return fields
    }
    
    // Filter fields based on permission
    const allowedFields = permission.conditions.fields as string[]
    return fields.filter(field => allowedFields.includes(field))
  }

  /**
   * Filter data based on user permissions
   */
  filterData<T>(
    userRole: UserRole,
    resource: string,
    data: T[],
    context?: Record<string, any>
  ): T[] {
    if (!this.hasPermission(userRole, resource, 'read', context)) {
      return []
    }
    
    const permission = this.getPermission(userRole, resource, 'read')
    
    if (!permission?.conditions) {
      return data
    }
    
    // Apply filtering based on conditions
    return data.filter(item => this.checkDataConditions(permission.conditions!, item, context))
  }

  /**
   * Get user's accessible resources
   */
  getAccessibleResources(userRole: UserRole): string[] {
    const permissions = this.getRolePermissions(userRole)
    return [...new Set(permissions.map(p => p.resource))]
  }

  /**
   * Check if user can perform bulk operations
   */
  canPerformBulkOperation(
    userRole: UserRole,
    resource: string,
    action: string,
    itemCount: number
  ): boolean {
    // Admins can perform any bulk operation
    if (userRole === 'admin') {
      return true
    }
    
    // Teachers can perform limited bulk operations
    if (userRole === 'teacher' && itemCount <= 50) {
      return this.hasPermission(userRole, resource, action)
    }
    
    // Students and parents cannot perform bulk operations
    return false
  }

  private getPermission(
    userRole: UserRole,
    resource: string,
    action: string
  ): Permission | undefined {
    const rolePermissions = ROLE_PERMISSIONS[userRole] || []
    return rolePermissions.find(
      p => p.resource === resource && p.action === action
    )
  }

  private checkConditions(
    conditions: Record<string, any>,
    context: Record<string, any>
  ): boolean {
    for (const [key, value] of Object.entries(conditions)) {
      if (key === 'fields') continue // Skip field restrictions for general permission check
      
      if (context[key] !== value) {
        return false
      }
    }
    
    return true
  }

  private checkDataConditions(
    conditions: Record<string, any>,
    item: any,
    context?: Record<string, any>
  ): boolean {
    // Implement specific data filtering logic based on conditions
    if (conditions.ownRecord && context?.userId) {
      return item.id === context.userId || item.studentId === context.userId
    }
    
    if (conditions.childrenOnly && context?.childrenIds) {
      return context.childrenIds.includes(item.id || item.studentId)
    }
    
    if (conditions.assignedClasses && context?.assignedClassIds) {
      return context.assignedClassIds.includes(item.classId || item.gradeId)
    }
    
    return true
  }
}

// Export singleton instance
export const permissionService = new PermissionService()

// Helper hooks for React components
export function usePermissions(userRole: UserRole) {
  return {
    hasPermission: (resource: string, action: string, context?: Record<string, any>) =>
      permissionService.hasPermission(userRole, resource, action, context),
    
    canAccessFields: (resource: string, action: string, fields: string[], context?: Record<string, any>) =>
      permissionService.canAccessFields(userRole, resource, action, fields, context),
    
    getAccessibleResources: () => permissionService.getAccessibleResources(userRole),
    
    canPerformBulkOperation: (resource: string, action: string, itemCount: number) =>
      permissionService.canPerformBulkOperation(userRole, resource, action, itemCount),
  }
}
