/**
 * Production-ready utility functions for safe data access and manipulation
 */

// Safe number formatting with fallback
export const safeNumber = (value: any, fallback = 0): number => {
  if (value === null || value === undefined || isNaN(Number(value))) {
    return fallback
  }
  return Number(value)
}

// Safe string formatting with fallback
export const safeString = (value: any, fallback = ''): string => {
  if (value === null || value === undefined) {
    return fallback
  }
  return String(value)
}

// Safe locale string formatting for numbers
export const safeToLocaleString = (value: any, fallback = '0'): string => {
  const num = safeNumber(value, 0)
  try {
    return num.toLocaleString()
  } catch {
    return fallback
  }
}

// Safe capitalize function
export const safeCapitalize = (value: any, fallback = 'Unknown'): string => {
  const str = safeString(value, fallback)
  if (!str || str.length === 0) return fallback
  try {
    return str.charAt(0).toUpperCase() + str.slice(1)
  } catch {
    return fallback
  }
}

// Safe date formatting
export const safeDate = (value: any, fallback = 'Unknown'): string => {
  if (!value) return fallback
  try {
    const date = new Date(value)
    if (isNaN(date.getTime())) return fallback
    return date.toLocaleDateString()
  } catch {
    return fallback
  }
}

// Safe percentage formatting
export const safePercentage = (value: any, decimals = 1, fallback = '0%'): string => {
  const num = safeNumber(value, 0)
  try {
    return `${num.toFixed(decimals)}%`
  } catch {
    return fallback
  }
}

// Safe array access
export const safeArray = <T>(value: any, fallback: T[] = []): T[] => {
  if (Array.isArray(value)) return value
  return fallback
}

// Safe object property access
export const safeProp = <T>(obj: any, path: string, fallback?: T): T => {
  if (!obj || typeof obj !== 'object') return fallback as T
  
  const keys = path.split('.')
  let current = obj
  
  for (const key of keys) {
    if (current?.[key] === undefined || current?.[key] === null) {
      return fallback as T
    }
    current = current[key]
  }
  
  return current as T
}

// Safe tenant data access
export interface SafeTenantData {
  id: string
  name: string
  status: string
  plan: string
  monthlyActiveUsers: number
  storageUsedGB: number
  storageQuotaGB: number
  createdAt: string
  subdomain: string
  customDomain: string | null
}

export const safeTenant = (tenant: any): SafeTenantData => {
  if (!tenant) {
    return {
      id: 'unknown',
      name: 'Unknown School',
      status: 'unknown',
      plan: 'unknown',
      monthlyActiveUsers: 0,
      storageUsedGB: 0,
      storageQuotaGB: 0,
      createdAt: new Date().toISOString(),
      subdomain: 'unknown',
      customDomain: null
    }
  }

  return {
    id: safeString(tenant.id, 'unknown'),
    name: safeString(tenant.name, 'Unknown School'),
    status: safeString(tenant.status || tenant.subscription?.status, 'unknown'),
    plan: safeString(tenant.plan || tenant.subscription?.plan, 'unknown'),
    monthlyActiveUsers: safeNumber(tenant.monthlyActiveUsers || tenant.stats?.totalUsers, 0),
    storageUsedGB: safeNumber(tenant.storageUsedGB, 0),
    storageQuotaGB: safeNumber(tenant.storageQuotaGB || tenant.subscription?.maxStorage, 50),
    createdAt: safeString(tenant.createdAt, new Date().toISOString()),
    subdomain: safeString(tenant.subdomain || tenant.domain, 'unknown'),
    customDomain: tenant.customDomain || null
  }
}

// Loading state utilities
export const createLoadingSkeleton = (count: number = 1) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `skeleton-${i}`,
    loading: true
  }))
}

// Error handling utilities
export const withErrorBoundary = <T>(
  fn: () => T,
  fallback: T,
  errorMessage?: string
): T => {
  try {
    return fn()
  } catch (error) {
    if (errorMessage) {
      console.warn(errorMessage, error)
    }
    return fallback
  }
}

// Data validation utilities
export const isValidData = (data: any): boolean => {
  return data !== null && data !== undefined && typeof data === 'object'
}

export const isValidArray = (data: any): boolean => {
  return Array.isArray(data) && data.length > 0
}

// Currency formatting utility
export const safeCurrency = (
  amount: any, 
  currency = 'USD', 
  locale = 'en-US',
  fallback = '$0'
): string => {
  const num = safeNumber(amount, 0)
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
    }).format(num)
  } catch {
    return fallback
  }
}