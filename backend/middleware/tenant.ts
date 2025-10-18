import type { Request, Response, NextFunction } from "express"
import type { SessionUser } from "./auth"

// Attaches tenantId to request based on JWT token first, then x-tenant-id header (defaults to 'default')
export function tenantMiddleware(req: Request, _res: Response, next: NextFunction) {
  const user = (req as any).user as SessionUser | undefined
  
  // Use tenantId from JWT token if authenticated user exists
  let tenantId: string
  if (user && user.tenantId) {
    tenantId = user.tenantId
  } else {
    // Fallback to header for unauthenticated requests or legacy compatibility
    tenantId = (req.header("x-tenant-id") || "default").trim()
  }
  
  ;(req as any).tenantId = tenantId
  next()
}
