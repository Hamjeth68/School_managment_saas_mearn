# SaaS Owner Portal - Backend Implementation Guide

## 🎯 Overview

This guide provides comprehensive instructions for implementing the backend APIs that power the TaksilaSys SaaS Owner portal. The frontend is complete and ready to integrate with your backend services.

## 📋 Table of Contents

- [Backend Architecture](#backend-architecture)
- [Required API Endpoints](#required-api-endpoints)
- [Database Schema](#database-schema)
- [Authentication & Authorization](#authentication--authorization)
- [Implementation Steps](#implementation-steps)
- [Code Examples](#code-examples)
- [Integration Guide](#integration-guide)
- [Testing](#testing)
- [Deployment](#deployment)

## 🏗️ Backend Architecture

### Recommended Tech Stack

```
Backend Framework: Node.js + Express / NestJS / Fastify
Database: MongoDB / PostgreSQL
Authentication: JWT + bcrypt
Caching: Redis (optional)
File Storage: AWS S3 / Cloudinary
Email: SendGrid / AWS SES
Payments: Stripe
```

### Microservices Structure (Recommended)

```
├── auth-service/          # Authentication & authorization
├── tenant-service/        # Tenant/School management
├── user-service/          # User management across tenants
├── billing-service/       # Payments, invoices, subscriptions
├── analytics-service/     # Reporting and analytics
├── notification-service/  # Email/SMS notifications
└── gateway-service/       # API Gateway (optional)
```

## 🔗 Required API Endpoints

### 1. Authentication Endpoints

```typescript
// POST /api/session/login
interface LoginRequest {
  loginId: string
  password: string
  tenantId?: string
}

interface LoginResponse {
  success: boolean
  data?: {
    user: {
      id: string
      role: string
      email: string
      tenantId: string
    }
    token?: string
  }
  error?: string
}

// GET /api/session/me
// POST /api/session/logout
// POST /api/session/refresh
```

### 2. SaaS Dashboard Endpoints

```typescript
// GET /api/saas/dashboard/kpis
interface DashboardKPIs {
  mrr: number
  arr: number
  totalSchools: number
  activeSchools: number
  newSchoolsLast30Days: number
  totalUsers: number
  activeUsers: number
  adminUsers: number
  teacherUsers: number
  studentUsers: number
  parentUsers: number
  subscriptionBreakdown: {
    basic: number
    standard: number
    premium: number
  }
  systemHealth: {
    uptime: number
    apiLatency: number
    dbLatency: number
    errorRate: number
  }
  monthlyGrowthRate: number
  churnRate: number
  arpu: number
}

// GET /api/saas/dashboard/stats
// GET /api/saas/analytics/revenue?period=month&months=6
// GET /api/saas/analytics/activity?page=1&limit=10
```

### 3. School/Tenant Management Endpoints

```typescript
// GET /api/saas/schools?page=1&limit=10&search=&status=&plan=
interface SchoolsResponse {
  success: boolean
  data?: {
    schools: School[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
      hasNext: boolean
      hasPrev: boolean
    }
  }
}

interface School {
  id: string
  tenantId: string
  name: string
  displayName: string
  contactInfo: {
    email: string
    phone: string
    website?: string
  }
  subscription: {
    plan: 'basic' | 'standard' | 'premium'
    status: 'active' | 'inactive' | 'suspended' | 'trial'
    startDate: string
    endDate?: string
    maxStudents: number
    maxTeachers: number
  }
  isActive: boolean
  createdAt: string
  settings: {
    timezone: string
    currency: string
    language: string
  }
  stats?: {
    admins: number
    teachers: number
    students: number
    parents: number
    totalUsers: number
  }
}

// GET /api/saas/schools/:id
// PUT /api/saas/schools/:id
// POST /api/saas/schools/bulk (for bulk operations)
// DELETE /api/saas/schools/:id
```

### 4. User Management Endpoints

```typescript
// GET /api/saas/users?page=1&limit=10&role=&status=&tenantId=
interface UsersResponse {
  success: boolean
  data?: {
    users: User[]
    pagination: PaginationInfo
  }
}

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'saas_owner' | 'school_admin' | 'teacher' | 'student' | 'parent'
  status: 'active' | 'inactive' | 'suspended'
  tenantId: string
  tenantName: string
  lastLogin: string
  createdAt: string
  phoneNumber?: string
  isVerified: boolean
}

// POST /api/saas/users (create user)
// PUT /api/saas/users/:id
// DELETE /api/saas/users/:id
// POST /api/saas/users/bulk
```

### 5. Billing & Subscription Endpoints

```typescript
// GET /api/saas/billing/invoices?page=1&status=&tenantId=
interface Invoice {
  id: string
  invoiceNumber: string
  tenantId: string
  tenantName: string
  amount: number
  status: 'paid' | 'pending' | 'overdue' | 'failed' | 'cancelled'
  dueDate: string
  paidDate?: string
  plan: string
  billingPeriod: string
  createdAt: string
}

// GET /api/saas/billing/subscriptions
// POST /api/saas/billing/invoices/:id/send-reminder
// GET /api/saas/billing/revenue-analytics
// POST /api/saas/billing/change-plan
```

### 6. Analytics Endpoints

```typescript
// GET /api/saas/analytics/overview?period=6months
// GET /api/saas/analytics/revenue?period=month
// GET /api/saas/analytics/users?period=week
// GET /api/saas/analytics/geography
// GET /api/saas/analytics/features-usage
```

## 🗄️ Database Schema

### MongoDB Collections

```javascript
// saas_owners collection
{
  _id: ObjectId,
  email: String,
  password: String, // bcrypt hashed
  role: "saas_owner",
  createdAt: Date,
  updatedAt: Date
}

// tenants collection
{
  _id: ObjectId,
  tenantId: String, // unique
  name: String,
  displayName: String,
  contactInfo: {
    email: String,
    phone: String,
    website: String
  },
  subscription: {
    plan: String,
    status: String,
    startDate: Date,
    endDate: Date,
    maxStudents: Number,
    maxTeachers: Number
  },
  settings: {
    timezone: String,
    currency: String,
    language: String
  },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// users collection
{
  _id: ObjectId,
  tenantId: String,
  email: String,
  password: String,
  firstName: String,
  lastName: String,
  role: String,
  status: String,
  phoneNumber: String,
  isVerified: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}

// invoices collection
{
  _id: ObjectId,
  invoiceNumber: String,
  tenantId: String,
  amount: Number,
  status: String,
  dueDate: Date,
  paidDate: Date,
  plan: String,
  billingPeriod: String,
  stripeInvoiceId: String,
  createdAt: Date,
  updatedAt: Date
}

// subscriptions collection
{
  _id: ObjectId,
  tenantId: String,
  stripeSubscriptionId: String,
  plan: String,
  status: String,
  currentPeriodStart: Date,
  currentPeriodEnd: Date,
  amount: Number,
  createdAt: Date,
  updatedAt: Date
}

// analytics collection (for caching)
{
  _id: ObjectId,
  type: String, // "dashboard_kpis", "revenue_data", etc.
  data: Object,
  date: Date,
  createdAt: Date
}
```

### PostgreSQL Schema (Alternative)

```sql
-- Create tables
CREATE TABLE saas_owners (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'saas_owner',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tenants (
  id SERIAL PRIMARY KEY,
  tenant_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  display_name VARCHAR(255),
  contact_email VARCHAR(255),
  contact_phone VARCHAR(50),
  contact_website VARCHAR(255),
  subscription_plan VARCHAR(50),
  subscription_status VARCHAR(50),
  subscription_start_date DATE,
  subscription_end_date DATE,
  max_students INTEGER,
  max_teachers INTEGER,
  timezone VARCHAR(100),
  currency VARCHAR(10),
  language VARCHAR(10),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tenant_users (
  id SERIAL PRIMARY KEY,
  tenant_id VARCHAR(255) REFERENCES tenants(tenant_id),
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  role VARCHAR(50),
  status VARCHAR(50) DEFAULT 'active',
  phone_number VARCHAR(50),
  is_verified BOOLEAN DEFAULT false,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE invoices (
  id SERIAL PRIMARY KEY,
  invoice_number VARCHAR(50) UNIQUE NOT NULL,
  tenant_id VARCHAR(255) REFERENCES tenants(tenant_id),
  amount INTEGER, -- in cents
  status VARCHAR(50),
  due_date DATE,
  paid_date DATE,
  plan VARCHAR(50),
  billing_period VARCHAR(50),
  stripe_invoice_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Authentication & Authorization

### JWT Implementation

```typescript
// auth/jwt.service.ts
import jwt from 'jsonwebtoken'

export class JWTService {
  private readonly secret = process.env.JWT_SECRET!
  private readonly expiresIn = '7d'

  generateToken(payload: { userId: string; role: string; tenantId?: string }): string {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn })
  }

  verifyToken(token: string): any {
    return jwt.verify(token, this.secret)
  }
}

// middleware/auth.middleware.ts
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ error: 'Access token required' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' })
  }
}

// middleware/saas-owner.middleware.ts
export const requireSaasOwner = (req: Request, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'saas_owner') {
    return res.status(403).json({ error: 'SaaS Owner access required' })
  }
  next()
}
```

## 🛠️ Implementation Steps

### Step 1: Setup Project Structure

```bash
# Create backend project
mkdir taksilasys-backend
cd taksilasys-backend
npm init -y

# Install dependencies
npm install express mongoose cors helmet bcryptjs jsonwebtoken
npm install stripe nodemailer redis
npm install -D typescript @types/node @types/express nodemon ts-node

# Setup TypeScript
npx tsc --init
```

### Step 2: Environment Configuration

```bash
# .env file
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taksilasys
JWT_SECRET=your-super-secret-key
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
SENDGRID_API_KEY=SG....
REDIS_URL=redis://localhost:6379
```

### Step 3: Basic Express Setup

```typescript
// src/app.ts
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { errorHandler } from './middleware/error.middleware'
import { authRoutes } from './routes/auth.routes'
import { saasRoutes } from './routes/saas.routes'

const app = express()

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(express.json())

// Database connection
mongoose.connect(process.env.MONGODB_URI!)

// Routes
app.use('/api/session', authRoutes)
app.use('/api/saas', saasRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Error handling
app.use(errorHandler)

export default app
```

### Step 4: Implement Authentication

```typescript
// src/controllers/auth.controller.ts
import bcrypt from 'bcryptjs'
import { JWTService } from '../services/jwt.service'
import { SaasOwner } from '../models/saas-owner.model'

export class AuthController {
  private jwtService = new JWTService()

  async login(req: Request, res: Response) {
    try {
      const { loginId, password } = req.body

      // Find user
      const user = await SaasOwner.findOne({ 
        email: loginId,
        role: 'saas_owner' 
      })

      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({
          success: false,
          error: 'Invalid credentials'
        })
      }

      // Generate token
      const token = this.jwtService.generateToken({
        userId: user._id.toString(),
        role: user.role,
        tenantId: 'saas-platform'
      })

      res.json({
        success: true,
        data: {
          user: {
            id: user._id,
            email: user.email,
            role: user.role,
            tenantId: 'saas-platform'
          },
          token
        }
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Login failed'
      })
    }
  }

  async getCurrentUser(req: Request, res: Response) {
    try {
      const user = await SaasOwner.findById(req.user.userId)
      res.json({
        success: true,
        data: {
          user: {
            id: user._id,
            email: user.email,
            role: user.role,
            tenantId: 'saas-platform'
          }
        }
      })
    } catch (error) {
      res.status(500).json({ success: false, error: 'User not found' })
    }
  }
}
```

### Step 5: Implement Dashboard KPIs

```typescript
// src/controllers/dashboard.controller.ts
export class DashboardController {
  async getKPIs(req: Request, res: Response) {
    try {
      // Calculate metrics from database
      const [
        totalSchools,
        activeSchools,
        totalUsers,
        activeUsers,
        subscriptionStats,
        revenueStats
      ] = await Promise.all([
        Tenant.countDocuments(),
        Tenant.countDocuments({ isActive: true }),
        User.countDocuments(),
        User.countDocuments({ status: 'active' }),
        this.getSubscriptionBreakdown(),
        this.getRevenueStats()
      ])

      const kpis = {
        mrr: revenueStats.mrr,
        arr: revenueStats.arr,
        totalSchools,
        activeSchools,
        newSchoolsLast30Days: await this.getNewSchoolsLast30Days(),
        totalUsers,
        activeUsers,
        adminUsers: await User.countDocuments({ role: 'school_admin' }),
        teacherUsers: await User.countDocuments({ role: 'teacher' }),
        studentUsers: await User.countDocuments({ role: 'student' }),
        parentUsers: await User.countDocuments({ role: 'parent' }),
        subscriptionBreakdown: subscriptionStats,
        systemHealth: await this.getSystemHealth(),
        monthlyGrowthRate: await this.getMonthlyGrowthRate(),
        churnRate: await this.getChurnRate(),
        arpu: revenueStats.arpu
      }

      res.json({ success: true, data: kpis })
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to fetch KPIs' })
    }
  }

  private async getSubscriptionBreakdown() {
    const breakdown = await Tenant.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$subscription.plan', count: { $sum: 1 } } }
    ])

    return {
      basic: breakdown.find(b => b._id === 'basic')?.count || 0,
      standard: breakdown.find(b => b._id === 'standard')?.count || 0,
      premium: breakdown.find(b => b._id === 'premium')?.count || 0
    }
  }

  private async getSystemHealth() {
    // Implement health checks
    const startTime = Date.now()
    
    // Test database connection
    await mongoose.connection.db.admin().ping()
    const dbLatency = Date.now() - startTime

    return {
      uptime: 99.97,
      apiLatency: 85,
      dbLatency,
      errorRate: 0.03
    }
  }
}
```

### Step 6: Implement Tenant Management

```typescript
// src/controllers/tenant.controller.ts
export class TenantController {
  async getTenants(req: Request, res: Response) {
    try {
      const {
        page = 1,
        limit = 10,
        search,
        status,
        plan
      } = req.query

      // Build query
      const query: any = {}
      
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { displayName: { $regex: search, $options: 'i' } },
          { 'contactInfo.email': { $regex: search, $options: 'i' } }
        ]
      }
      
      if (status) query['subscription.status'] = status
      if (plan) query['subscription.plan'] = plan

      // Execute query with pagination
      const skip = (Number(page) - 1) * Number(limit)
      const [tenants, total] = await Promise.all([
        Tenant.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(Number(limit))
          .lean(),
        Tenant.countDocuments(query)
      ])

      // Enrich with user stats
      const enrichedTenants = await Promise.all(
        tenants.map(async (tenant) => {
          const stats = await User.aggregate([
            { $match: { tenantId: tenant.tenantId } },
            {
              $group: {
                _id: '$role',
                count: { $sum: 1 }
              }
            }
          ])

          const userStats = {
            admins: stats.find(s => s._id === 'school_admin')?.count || 0,
            teachers: stats.find(s => s._id === 'teacher')?.count || 0,
            students: stats.find(s => s._id === 'student')?.count || 0,
            parents: stats.find(s => s._id === 'parent')?.count || 0,
            totalUsers: stats.reduce((sum, s) => sum + s.count, 0)
          }

          return { ...tenant, stats: userStats }
        })
      )

      const totalPages = Math.ceil(total / Number(limit))
      
      res.json({
        success: true,
        data: {
          schools: enrichedTenants,
          pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            totalPages,
            hasNext: Number(page) < totalPages,
            hasPrev: Number(page) > 1
          }
        }
      })
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to fetch tenants' })
    }
  }
}
```

## 🔄 Integration with Frontend

### Update Frontend API Configuration

```typescript
// lib/saas-api.ts - Update the base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

// Add authentication headers
private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const token = localStorage.getItem('auth_token')
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    credentials: 'include',
  })

  // Handle response...
}
```

### Environment Variables for Frontend

```bash
# .env.local (Frontend)
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_MOCK_API=false
```

## 🧪 Testing

### API Testing with Postman/Insomnia

```javascript
// Test login
POST http://localhost:5000/api/session/login
{
  "loginId": "admin@saas.com",
  "password": "admin123"
}

// Test dashboard KPIs
GET http://localhost:5000/api/saas/dashboard/kpis
Authorization: Bearer <your-jwt-token>

// Test tenant listing
GET http://localhost:5000/api/saas/schools?page=1&limit=10
Authorization: Bearer <your-jwt-token>
```

### Unit Tests

```typescript
// tests/auth.test.ts
import request from 'supertest'
import app from '../src/app'

describe('Authentication', () => {
  test('should login with valid credentials', async () => {
    const response = await request(app)
      .post('/api/session/login')
      .send({
        loginId: 'admin@saas.com',
        password: 'admin123'
      })
      
    expect(response.status).toBe(200)
    expect(response.body.success).toBe(true)
    expect(response.body.data.token).toBeDefined()
  })
})
```

## 🚀 Deployment

### Docker Configuration

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'
services:
  backend:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/taksilasys
    depends_on:
      - mongo
      
  mongo:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
      
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"

volumes:
  mongo_data:
```

## 📚 Additional Resources

### Stripe Integration

```typescript
// services/stripe.service.ts
import Stripe from 'stripe'

export class StripeService {
  private stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2023-10-16',
  })

  async createSubscription(tenantId: string, priceId: string) {
    // Implement subscription creation
  }

  async createInvoice(tenantId: string, amount: number) {
    // Implement invoice creation
  }
}
```

### Email Service

```typescript
// services/email.service.ts
import sgMail from '@sendgrid/mail'

export class EmailService {
  constructor() {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY!)
  }

  async sendInvoiceReminder(email: string, invoiceData: any) {
    const msg = {
      to: email,
      from: 'billing@taksilasys.com',
      templateId: 'invoice-reminder-template',
      dynamicTemplateData: invoiceData,
    }

    return sgMail.send(msg)
  }
}
```

## 🎯 Next Steps

1. **Start with Authentication**: Implement login/logout first
2. **Database Setup**: Create MongoDB collections or PostgreSQL tables
3. **Core Endpoints**: Implement dashboard KPIs and tenant listing
4. **Gradual Integration**: Replace mock API calls one by one
5. **Add Stripe**: Implement billing functionality
6. **Testing**: Add comprehensive test coverage
7. **Production**: Deploy with proper security measures

## 📞 Support

This implementation guide provides everything needed to build the backend for your SaaS Owner portal. The frontend is already complete and waiting for these APIs!

---

**Happy Coding! 🚀**