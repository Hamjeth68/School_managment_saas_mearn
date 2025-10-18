import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { ENV } from "../config/env.js"

export type SessionUser = {
  sub: string
  role: "saas_owner" | "school_admin" | "teacher" | "student" | "parent"
  loginId: string
  tenantId: string
  schoolId?: string // Only for school_admin role
  permissions?: string[] // Role-based permissions
}

export function authOptional(req: Request, _res: Response, next: NextFunction) {
  const token = (req as any).cookies?.session
  if (!token) return next()
  try {
    const payload = jwt.verify(token, ENV.JWT_SECRET) as SessionUser
    ;(req as any).user = payload
  } catch {
    // ignore invalid tokens in optional mode
  }
  next()
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  // Check for token in cookies or Authorization header
  const token = (req as any).cookies?.session || 
                (req.headers.authorization && req.headers.authorization.startsWith('Bearer ') 
                  ? req.headers.authorization.split(' ')[1] 
                  : null)
                  
  if (!token) return res.status(401).json({ error: "Unauthenticated" })
  
  try {
    const payload = jwt.verify(token, ENV.JWT_SECRET) as SessionUser
    ;(req as any).user = payload
    return next()
  } catch (error) {
    console.error("Auth error:", error)
    return res.status(401).json({ error: "Unauthenticated" })
  }
}

export function requireRole(...roles: SessionUser["role"][]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as SessionUser | undefined
    if (!user) return res.status(401).json({ error: "Unauthenticated" })
    if (!roles.includes(user.role)) return res.status(403).json({ error: "Forbidden" })
    next()
  }
}

// Ensures tenant isolation - users can only access data from their tenant
export function requireTenantAccess(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user as SessionUser | undefined
  if (!user) return res.status(401).json({ error: "Unauthenticated" })
  
  // SaaS Owner can access all tenants
  if (user.role === "saas_owner") return next()
  
  // Get tenant from request (URL param, body, or query)
  const requestTenantId = req.params.tenantId || req.body.tenantId || req.query.tenantId
  
  // Ensure user can only access their own tenant data
  if (requestTenantId && requestTenantId !== user.tenantId) {
    return res.status(403).json({ error: "Access denied to tenant data" })
  }
  
  next()
}

// Check if user has specific permission
export function requirePermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as SessionUser | undefined
    if (!user) return res.status(401).json({ error: "Unauthenticated" })
    
    // SaaS Owner has all permissions
    if (user.role === "saas_owner") return next()
    
    if (!user.permissions || !user.permissions.includes(permission)) {
      return res.status(403).json({ error: "Insufficient permissions" })
    }
    
    next()
  }
}
