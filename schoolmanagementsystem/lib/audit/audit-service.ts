import type { AuditLog } from '@/types/student'

export interface AuditContext {
  userId: string
  userRole: string
  tenantId: string
  ipAddress?: string
  userAgent?: string
  sessionId?: string
}

export interface ChangeRecord {
  field: string
  oldValue: any
  newValue: any
  fieldType: 'string' | 'number' | 'boolean' | 'object' | 'array'
}

export class AuditService {
  private static instance: AuditService
  private auditLogs: AuditLog[] = []

  static getInstance(): AuditService {
    if (!AuditService.instance) {
      AuditService.instance = new AuditService()
    }
    return AuditService.instance
  }

  /**
   * Log an audit event
   */
  async logEvent(
    entityType: AuditLog['entityType'],
    entityId: string,
    action: AuditLog['action'],
    context: AuditContext,
    changes?: Record<string, { old: any; new: any }>,
    reason?: string
  ): Promise<string> {
    const auditLog: AuditLog = {
      id: this.generateId(),
      entityType,
      entityId,
      action,
      changes,
      performedBy: context.userId,
      performedAt: new Date(),
      ipAddress: context.ipAddress,
      userAgent: context.userAgent,
      reason,
    }

    // Store audit log (in real implementation, this would go to database)
    this.auditLogs.push(auditLog)

    // Send to audit service/database
    await this.persistAuditLog(auditLog)

    return auditLog.id
  }

  /**
   * Log student creation
   */
  async logStudentCreation(
    studentId: string,
    studentData: any,
    context: AuditContext
  ): Promise<string> {
    return this.logEvent(
      'student',
      studentId,
      'create',
      context,
      { created: { old: null, new: studentData } },
      'New student registration'
    )
  }

  /**
   * Log student update with field-level changes
   */
  async logStudentUpdate(
    studentId: string,
    oldData: any,
    newData: any,
    context: AuditContext,
    reason?: string
  ): Promise<string> {
    const changes = this.detectChanges(oldData, newData)
    
    if (Object.keys(changes).length === 0) {
      return '' // No changes to log
    }

    return this.logEvent(
      'student',
      studentId,
      'update',
      context,
      changes,
      reason || 'Student information updated'
    )
  }

  /**
   * Log student deletion
   */
  async logStudentDeletion(
    studentId: string,
    studentData: any,
    context: AuditContext,
    reason?: string
  ): Promise<string> {
    return this.logEvent(
      'student',
      studentId,
      'delete',
      context,
      { deleted: { old: studentData, new: null } },
      reason || 'Student record deleted'
    )
  }

  /**
   * Log account creation
   */
  async logAccountCreation(
    accountType: 'student' | 'parent',
    accountId: string,
    context: AuditContext
  ): Promise<string> {
    return this.logEvent(
      'account',
      accountId,
      'create',
      context,
      undefined,
      `${accountType} account created`
    )
  }

  /**
   * Log login attempt
   */
  async logLogin(
    accountType: 'student' | 'parent',
    accountId: string,
    success: boolean,
    context: AuditContext
  ): Promise<string> {
    return this.logEvent(
      'account',
      accountId,
      'login',
      context,
      { success: { old: null, new: success } },
      success ? 'Successful login' : 'Failed login attempt'
    )
  }

  /**
   * Log password reset
   */
  async logPasswordReset(
    accountType: 'student' | 'parent',
    accountId: string,
    context: AuditContext,
    initiatedBy: 'user' | 'admin' = 'user'
  ): Promise<string> {
    return this.logEvent(
      'account',
      accountId,
      'password_reset',
      context,
      { initiatedBy: { old: null, new: initiatedBy } },
      `Password reset ${initiatedBy === 'admin' ? 'by administrator' : 'by user'}`
    )
  }

  /**
   * Get audit logs with filtering
   */
  async getAuditLogs(filters: {
    entityType?: string
    entityId?: string
    action?: string
    performedBy?: string
    dateFrom?: Date
    dateTo?: Date
    limit?: number
    offset?: number
  }): Promise<{ logs: AuditLog[]; total: number }> {
    let filteredLogs = [...this.auditLogs]

    // Apply filters
    if (filters.entityType) {
      filteredLogs = filteredLogs.filter(log => log.entityType === filters.entityType)
    }
    if (filters.entityId) {
      filteredLogs = filteredLogs.filter(log => log.entityId === filters.entityId)
    }
    if (filters.action) {
      filteredLogs = filteredLogs.filter(log => log.action === filters.action)
    }
    if (filters.performedBy) {
      filteredLogs = filteredLogs.filter(log => log.performedBy === filters.performedBy)
    }
    if (filters.dateFrom) {
      filteredLogs = filteredLogs.filter(log => log.performedAt >= filters.dateFrom!)
    }
    if (filters.dateTo) {
      filteredLogs = filteredLogs.filter(log => log.performedAt <= filters.dateTo!)
    }

    // Sort by date (newest first)
    filteredLogs.sort((a, b) => b.performedAt.getTime() - a.performedAt.getTime())

    const total = filteredLogs.length
    const offset = filters.offset || 0
    const limit = filters.limit || 50

    const logs = filteredLogs.slice(offset, offset + limit)

    return { logs, total }
  }

  /**
   * Get audit summary for entity
   */
  async getEntityAuditSummary(entityType: string, entityId: string): Promise<{
    totalChanges: number
    lastModified: Date | null
    lastModifiedBy: string | null
    createdAt: Date | null
    createdBy: string | null
  }> {
    const entityLogs = this.auditLogs.filter(
      log => log.entityType === entityType && log.entityId === entityId
    )

    const createLog = entityLogs.find(log => log.action === 'create')
    const updateLogs = entityLogs.filter(log => log.action === 'update')
    const lastUpdate = updateLogs.sort((a, b) => b.performedAt.getTime() - a.performedAt.getTime())[0]

    return {
      totalChanges: updateLogs.length,
      lastModified: lastUpdate?.performedAt || createLog?.performedAt || null,
      lastModifiedBy: lastUpdate?.performedBy || createLog?.performedBy || null,
      createdAt: createLog?.performedAt || null,
      createdBy: createLog?.performedBy || null,
    }
  }

  /**
   * Rollback changes (for critical data)
   */
  async rollbackChanges(
    auditLogId: string,
    context: AuditContext
  ): Promise<{ success: boolean; error?: string }> {
    const auditLog = this.auditLogs.find(log => log.id === auditLogId)
    
    if (!auditLog) {
      return { success: false, error: 'Audit log not found' }
    }

    if (auditLog.action !== 'update') {
      return { success: false, error: 'Can only rollback update operations' }
    }

    if (!auditLog.changes) {
      return { success: false, error: 'No changes to rollback' }
    }

    try {
      // Create rollback data
      const rollbackData: Record<string, any> = {}
      for (const [field, change] of Object.entries(auditLog.changes)) {
        rollbackData[field] = change.old
      }

      // Log the rollback operation
      await this.logEvent(
        auditLog.entityType,
        auditLog.entityId,
        'update',
        context,
        Object.fromEntries(
          Object.entries(auditLog.changes).map(([field, change]) => [
            field,
            { old: change.new, new: change.old }
          ])
        ),
        `Rollback of changes from ${auditLog.performedAt.toISOString()}`
      )

      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to rollback changes' }
    }
  }

  /**
   * Export audit logs
   */
  async exportAuditLogs(
    filters: Parameters<typeof this.getAuditLogs>[0],
    format: 'csv' | 'json' | 'pdf'
  ): Promise<{ data: string; filename: string }> {
    const { logs } = await this.getAuditLogs(filters)
    
    const timestamp = new Date().toISOString().split('T')[0]
    const filename = `audit_logs_${timestamp}.${format}`

    switch (format) {
      case 'csv':
        return {
          data: this.convertToCSV(logs),
          filename
        }
      case 'json':
        return {
          data: JSON.stringify(logs, null, 2),
          filename
        }
      case 'pdf':
        return {
          data: this.convertToPDF(logs),
          filename
        }
      default:
        throw new Error('Unsupported export format')
    }
  }

  private detectChanges(oldData: any, newData: any): Record<string, { old: any; new: any }> {
    const changes: Record<string, { old: any; new: any }> = {}

    // Get all unique keys from both objects
    const allKeys = new Set([
      ...Object.keys(oldData || {}),
      ...Object.keys(newData || {})
    ])

    for (const key of allKeys) {
      const oldValue = oldData?.[key]
      const newValue = newData?.[key]

      // Skip certain fields that shouldn't be audited
      if (['updatedAt', 'lastModified', 'version'].includes(key)) {
        continue
      }

      if (!this.isEqual(oldValue, newValue)) {
        changes[key] = {
          old: oldValue,
          new: newValue
        }
      }
    }

    return changes
  }

  private isEqual(a: any, b: any): boolean {
    if (a === b) return true
    if (a == null || b == null) return a === b
    if (typeof a !== typeof b) return false
    
    if (typeof a === 'object') {
      if (Array.isArray(a) !== Array.isArray(b)) return false
      
      if (Array.isArray(a)) {
        if (a.length !== b.length) return false
        return a.every((item, index) => this.isEqual(item, b[index]))
      }
      
      const keysA = Object.keys(a)
      const keysB = Object.keys(b)
      if (keysA.length !== keysB.length) return false
      
      return keysA.every(key => this.isEqual(a[key], b[key]))
    }
    
    return false
  }

  private generateId(): string {
    return `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private async persistAuditLog(auditLog: AuditLog): Promise<void> {
    // In real implementation, this would save to database
    // For now, we'll just simulate the operation
    console.log('Audit log persisted:', auditLog.id)
  }

  private convertToCSV(logs: AuditLog[]): string {
    const headers = [
      'ID', 'Entity Type', 'Entity ID', 'Action', 'Performed By', 
      'Performed At', 'IP Address', 'User Agent', 'Reason', 'Changes'
    ]

    const rows = logs.map(log => [
      log.id,
      log.entityType,
      log.entityId,
      log.action,
      log.performedBy,
      log.performedAt.toISOString(),
      log.ipAddress || '',
      log.userAgent || '',
      log.reason || '',
      log.changes ? JSON.stringify(log.changes) : ''
    ])

    return [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n')
  }

  private convertToPDF(logs: AuditLog[]): string {
    // In real implementation, this would generate a proper PDF
    // For now, return a placeholder
    return `PDF content for ${logs.length} audit logs`
  }
}

// Export singleton instance
export const auditService = AuditService.getInstance()

// Middleware for automatic audit logging
export function withAuditLogging<T extends (...args: any[]) => any>(
  fn: T,
  entityType: AuditLog['entityType'],
  action: AuditLog['action']
): T {
  return (async (...args: Parameters<T>) => {
    const context = args[args.length - 1] as AuditContext
    const result = await fn(...args)
    
    // Log the operation
    if (result && result.id) {
      await auditService.logEvent(entityType, result.id, action, context)
    }
    
    return result
  }) as T
}
