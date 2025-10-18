import type { Request, Response, NextFunction } from "express"

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function notFound(_req: Request, _res: Response, next: NextFunction) {
  next(new ApiError(404, "Not Found"))
}

export function errorHandler(err: any, req: Request, res: Response, _next: NextFunction) {
  const status = err.status || 500
  const message = err.message || "Internal Server Error"
  
  // Don't log JSON parsing errors in development to reduce noise
  const isJsonParseError = err.type === 'entity.parse.failed' || err.message.includes('JSON')
  const shouldLog = process.env.NODE_ENV !== "production" && !isJsonParseError
  
  if (shouldLog) {
    console.error("[backend:error]", {
      message: err.message,
      status,
      path: req.path,
      method: req.method,
      stack: err.stack?.split('\n').slice(0, 3).join('\n')
    })
  } else if (isJsonParseError && process.env.NODE_ENV !== "production") {
    console.warn(`[backend:warn] JSON parse error on ${req.method} ${req.path} - likely malformed request`)
  }
  
  res.status(status).json({ error: { message, status } })
}
