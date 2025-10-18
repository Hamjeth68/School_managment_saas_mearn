import type { Request, Response, NextFunction } from "express"
import rateLimit from "express-rate-limit"
import helmet from "helmet"
import xss from "xss"
import validator from "validator"
import { ActivityLog, SystemMetric } from "../models/Analytics.js"
import type { SessionUser } from "./auth.js"

// Rate limiting configurations
export const generalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: {
    error: "Too many requests from this IP, please try again later"
  },
  standardHeaders: true,
  legacyHeaders: false,
})

export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 5 : 100, // More lenient for development
  message: {
    error: "Too many authentication attempts, please try again later"
  },
  standardHeaders: true,
  legacyHeaders: false,
})

export const apiRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // limit each IP to 500 requests per windowMs for API routes
  message: {
    error: "API rate limit exceeded, please try again later"
  },
  standardHeaders: true,
  legacyHeaders: false,
})

export const strictRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 50 : 1000, // Much higher limit for development
  message: {
    error: "Rate limit exceeded for sensitive operations"
  },
  standardHeaders: true,
  legacyHeaders: false,
})

// Security headers middleware
export function securityHeaders() {
  return helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "https://js.stripe.com"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "https://api.stripe.com"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["https://js.stripe.com", "https://hooks.stripe.com"],
      },
    },
    crossOriginEmbedderPolicy: false,
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    }
  })
}

// XSS protection middleware
export function xssProtection(req: Request, res: Response, next: NextFunction) {
  try {
    // Clean request body
    if (req.body && typeof req.body === 'object') {
      req.body = sanitizeObject(req.body)
    }
    
    // Clean query parameters
    if (req.query) {
      req.query = sanitizeObject(req.query as any)
    }
    
    next()
  } catch (error) {
    console.error("XSS protection error:", error)
    res.status(400).json({ error: "Invalid input data" })
  }
}

function sanitizeObject(obj: any): any {
  if (typeof obj === 'string') {
    return xss(obj, {
      whiteList: {}, // No HTML tags allowed
      stripIgnoreTag: true,
      stripIgnoreTagBody: ['script']
    })
  }
  
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject)
  }
  
  if (obj && typeof obj === 'object') {
    const sanitized: any = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        sanitized[key] = sanitizeObject(obj[key])
      }
    }
    return sanitized
  }
  
  return obj
}

// Input validation middleware
export function validateInput(schema: any) {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors: string[] = []
    
    // Validate required fields
    if (schema.required) {
      for (const field of schema.required) {
        if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
          errors.push(`${field} is required`)
        }
      }
    }
    
    // Validate field types and formats
    if (schema.fields) {
      for (const [field, rules] of Object.entries(schema.fields as any)) {
        const value = req.body[field]
        
        if (value !== undefined && value !== null) {
          // Type validation
          if (rules.type && typeof value !== rules.type) {
            errors.push(`${field} must be a ${rules.type}`)
            continue
          }
          
          // String validations
          if (rules.type === 'string') {
            if (rules.minLength && value.length < rules.minLength) {
              errors.push(`${field} must be at least ${rules.minLength} characters long`)
            }
            
            if (rules.maxLength && value.length > rules.maxLength) {
              errors.push(`${field} must be no more than ${rules.maxLength} characters long`)
            }
            
            if (rules.email && !validator.isEmail(value)) {
              errors.push(`${field} must be a valid email address`)
            }
            
            if (rules.url && !validator.isURL(value)) {
              errors.push(`${field} must be a valid URL`)
            }
            
            if (rules.pattern && !new RegExp(rules.pattern).test(value)) {
              errors.push(`${field} format is invalid`)
            }
          }
          
          // Number validations
          if (rules.type === 'number') {
            if (rules.min && value < rules.min) {
              errors.push(`${field} must be at least ${rules.min}`)
            }
            
            if (rules.max && value > rules.max) {
              errors.push(`${field} must be no more than ${rules.max}`)
            }
          }
          
          // Array validations
          if (rules.type === 'object' && Array.isArray(value)) {
            if (rules.minItems && value.length < rules.minItems) {
              errors.push(`${field} must have at least ${rules.minItems} items`)
            }
            
            if (rules.maxItems && value.length > rules.maxItems) {
              errors.push(`${field} must have no more than ${rules.maxItems} items`)
            }
          }
          
          // Enum validation
          if (rules.enum && !rules.enum.includes(value)) {
            errors.push(`${field} must be one of: ${rules.enum.join(', ')}`)
          }
        }
      }
    }
    
    if (errors.length > 0) {
      return res.status(400).json({
        error: "Validation failed",
        details: errors
      })
    }
    
    next()
  }
}

// Activity logging middleware
export function logActivity(req: Request, res: Response, next: NextFunction) {
  const startTime = Date.now()
  const user = (req as any).user as SessionUser | undefined
  
  // Override res.json to capture response
  const originalJson = res.json
  let responseData: any
  
  res.json = function(data: any) {
    responseData = data
    return originalJson.call(this, data)
  } as any
  
  // Log activity after response
  res.on('finish', async () => {
    try {
      const responseTime = Date.now() - startTime
      
      // Skip logging for health checks and static files
      if (req.path === '/health' || req.path.startsWith('/uploads/')) {
        return
      }
      
      // Log to activity log
      await ActivityLog.create({
        tenantId: user?.tenantId || 'unknown',
        userId: user?.sub || 'anonymous',
        userRole: user?.role || 'anonymous',
        action: `${req.method.toLowerCase()}_${req.path.replace(/^\/api\//, '').replace(/\//g, '_')}`,
        resource: req.path.split('/')[2] || 'unknown',
        method: req.method,
        endpoint: req.path,
        userAgent: req.get('User-Agent'),
        ipAddress: req.ip || req.connection.remoteAddress,
        statusCode: res.statusCode,
        responseTime,
        errorMessage: res.statusCode >= 400 ? (typeof responseData?.error === 'string' ? responseData.error : JSON.stringify(responseData?.error)) : undefined
      })
      
      // Log system metrics
      await SystemMetric.create({
        metricName: 'api_response_time',
        metricType: 'gauge',
        value: responseTime,
        unit: 'ms',
        dimensions: new Map([
          ['endpoint', req.path],
          ['method', req.method],
          ['status_code', res.statusCode.toString()]
        ])
      })
      
    } catch (error) {
      console.error('Activity logging error:', error)
    }
  })
  
  next()
}

// IP whitelist middleware (for admin routes)
export function ipWhitelist(allowedIPs: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const clientIP = req.ip || req.connection.remoteAddress || ''
    
    // In development, allow all IPs
    if (process.env.NODE_ENV !== 'production') {
      return next()
    }
    
    // Check if IP is in whitelist
    const isAllowed = allowedIPs.some(allowedIP => {
      if (allowedIP.includes('/')) {
        // CIDR notation support would go here
        return false
      }
      return clientIP === allowedIP
    })
    
    if (!isAllowed) {
      return res.status(403).json({
        error: "Access denied from this IP address"
      })
    }
    
    next()
  }
}

// Request size limiting middleware
export function limitRequestSize(maxSize: string = '1mb') {
  return (req: Request, res: Response, next: NextFunction) => {
    const contentLength = parseInt(req.get('content-length') || '0')
    const maxBytes = parseSize(maxSize)
    
    if (contentLength > maxBytes) {
      return res.status(413).json({
        error: "Request entity too large"
      })
    }
    
    next()
  }
}

function parseSize(size: string): number {
  const units: { [key: string]: number } = {
    b: 1,
    kb: 1024,
    mb: 1024 * 1024,
    gb: 1024 * 1024 * 1024
  }
  
  const match = size.toLowerCase().match(/^(\d+(?:\.\d+)?)(b|kb|mb|gb)$/)
  if (!match) {
    throw new Error('Invalid size format')
  }
  
  const [, num, unit] = match
  return Math.floor(parseFloat(num) * units[unit])
}

// CORS configuration
export const corsOptions = {
  origin: function (origin: string | undefined, callback: (error: Error | null, allow?: boolean) => void) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true)
    
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [
      'http://localhost:3000',
      'http://localhost:3001',
      'https://yourdomain.com'
    ]
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
}

// Suspicious activity detection middleware
export function detectSuspiciousActivity(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user as SessionUser | undefined
  const ipAddress = req.ip || req.connection.remoteAddress
  
  // Define suspicious patterns
  const suspiciousPatterns = [
    // SQL injection patterns
    /(\b(UNION|SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER)\b)/i,
    // XSS patterns
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    // Path traversal
    /\.\.[\/\\]/,
    // Command injection (more specific patterns)
    /[;&|`]\s*[a-zA-Z]/,  // Command separators followed by commands
    /\$\([^)]*\)/,        // Command substitution $()
    /\{[^}]*;[^}]*\}/,    // Code injection in braces
    /\|\s*[a-zA-Z]/       // Pipe to commands
  ]
  
  // Check request body and query parameters
  const requestData = JSON.stringify({ ...req.body, ...req.query })
  
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(requestData)) {
      console.warn(`Suspicious activity detected from IP: ${ipAddress}, User: ${user?.sub || 'anonymous'}, Pattern: ${pattern}`)
      
      // Log suspicious activity
      ActivityLog.create({
        tenantId: user?.tenantId || 'unknown',
        userId: user?.sub || 'anonymous',
        userRole: user?.role || 'anonymous',
        action: 'suspicious_activity_detected',
        resource: 'security',
        method: req.method,
        endpoint: req.path,
        userAgent: req.get('User-Agent'),
        ipAddress,
        statusCode: 400,
        errorMessage: 'Suspicious input pattern detected'
      }).catch(console.error)
      
      return res.status(400).json({
        error: "Invalid request"
      })
    }
  }
  
  next()
}

// Export validation schemas
export const validationSchemas = {
  login: {
    required: ['loginId', 'password'],
    fields: {
      loginId: { type: 'string', minLength: 3, maxLength: 100 },
      password: { type: 'string', minLength: 8, maxLength: 100 },
      tenantId: { type: 'string', maxLength: 100 }
    }
  },
  
  createUser: {
    required: ['tenantId', 'role', 'loginId', 'password'],
    fields: {
      tenantId: { type: 'string', maxLength: 100 },
      role: { type: 'string', enum: ['school_admin', 'teacher', 'student', 'parent'] },
      loginId: { type: 'string', minLength: 3, maxLength: 100 },
      password: { type: 'string', minLength: 8, maxLength: 100 },
      email: { type: 'string', email: true, maxLength: 255 },
      firstName: { type: 'string', maxLength: 100 },
      lastName: { type: 'string', maxLength: 100 },
      phone: { type: 'string', maxLength: 20 }
    }
  },
  
  createSchool: {
    required: ['schoolName', 'displayName', 'contactEmail', 'adminDetails'],
    fields: {
      schoolName: { type: 'string', minLength: 2, maxLength: 100 },
      displayName: { type: 'string', minLength: 2, maxLength: 100 },
      contactEmail: { type: 'string', email: true, maxLength: 255 },
      contactPhone: { type: 'string', maxLength: 20 },
      domain: { type: 'string', maxLength: 100 },
      subscriptionPlan: { type: 'string', enum: ['basic', 'standard', 'premium'] }
    }
  },
  
  updateSubscription: {
    required: ['action'],
    fields: {
      action: { type: 'string', enum: ['change_plan', 'cancel', 'reactivate'] },
      planId: { type: 'string', maxLength: 50 },
      cancelAtPeriodEnd: { type: 'boolean' }
    }
  }
}