# School Management SaaS Backend

A comprehensive multi-tenant SaaS backend for school management systems built with Node.js, Express, TypeScript, and MongoDB.

## Features

### 🏢 Multi-Tenant Architecture
- Complete tenant isolation
- School-specific data segregation
- Scalable SaaS architecture

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Account lockout protection
- Password reset functionality
- Session management

### 💳 Billing & Subscriptions
- Stripe integration for payments
- Subscription management (Basic, Standard, Premium)
- Invoice generation and tracking
- Usage-based billing
- Billing portal for customers
- Revenue analytics

### 📊 Analytics & Reporting
- Real-time system metrics
- User engagement analytics
- Revenue and growth tracking
- Cohort analysis
- Custom analytics queries
- Activity logging

### 👥 User Management
- Multi-role user system (SaaS Owner, School Admin, Teacher, Student, Parent)
- Bulk user operations
- User statistics and reporting
- Permission management

### 🛡️ Security Features
- Rate limiting (tiered by route sensitivity)
- XSS protection
- Input validation and sanitization
- Suspicious activity detection
- Security headers (Helmet.js)
- IP whitelisting for admin routes
- CORS configuration

### 🏫 School Management
- School creation and management
- Subscription plan assignment
- Bulk school operations
- School statistics and analytics

## Architecture

### Directory Structure

```
backend/
├── config/
│   ├── database.ts         # MongoDB connection
│   └── env.ts             # Environment configuration
├── controllers/
│   ├── auth.controller.ts        # Authentication endpoints
│   ├── billing.controller.ts    # Billing and subscriptions
│   ├── analytics.controller.ts  # Analytics and reporting
│   ├── user-management.controller.ts  # User CRUD operations
│   └── saas.controller.ts       # SaaS owner operations
├── middleware/
│   ├── auth.ts             # JWT authentication
│   ├── security.ts         # Security middleware
│   ├── tenant.ts           # Multi-tenant isolation
│   └── error.ts            # Error handling
├── models/
│   ├── Account.ts          # User account models
│   ├── School.ts           # School model
│   ├── Subscription.ts     # Billing models
│   ├── Invoice.ts          # Invoice and payment models
│   └── Analytics.ts        # Analytics and logging models
├── routes/
│   ├── auth.routes.ts      # Authentication routes
│   ├── billing.routes.ts   # Billing routes
│   ├── analytics.routes.ts # Analytics routes
│   ├── user-management.routes.ts  # User management routes
│   └── saas.routes.ts      # SaaS owner routes
├── services/
│   └── stripe.service.ts   # Stripe integration
└── utils/
    ├── password.ts         # Password hashing
    ├── pagination.ts       # Pagination helpers
    └── cache.ts           # Caching utilities
```

### Data Models

#### User Roles
- **SaaS Owner**: Platform administrator with full access
- **School Admin**: School-level administrator
- **Teacher**: Teaching staff with classroom access
- **Student**: Students with learning access
- **Parent**: Parents with child monitoring access

#### Subscription Plans
- **Basic**: $99/month - Up to 100 students, 10 teachers
- **Standard**: $199/month - Up to 500 students, 50 teachers
- **Premium**: $399/month - Unlimited students and teachers

## API Documentation

### Authentication Endpoints

```typescript
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
POST /api/auth/change-password
POST /api/auth/request-password-reset
POST /api/auth/reset-password
GET  /api/auth/validate
POST /api/auth/refresh
```

### SaaS Management Endpoints

```typescript
// Dashboard & Analytics
GET /api/saas/dashboard/kpis
GET /api/saas/dashboard/stats
GET /api/analytics/revenue
GET /api/analytics/activity

// School Management
GET /api/saas/schools
POST /api/saas/schools
PUT /api/saas/schools/:schoolId
GET /api/saas/schools/export
POST /api/saas/schools/bulk

// Account Management
PUT /api/saas/account/login-id
PUT /api/saas/account/password
```

### Billing Endpoints

```typescript
// Subscription Plans
GET /api/billing/plans
POST /api/billing/plans (SaaS Owner only)

// Subscriptions
GET /api/billing/subscriptions/:tenantId
POST /api/billing/subscriptions
PUT /api/billing/subscriptions/:tenantId

// Invoices & Payments
GET /api/billing/invoices/:tenantId
GET /api/billing/payments/:tenantId
POST /api/billing/portal/:tenantId

// Webhooks
POST /api/billing/webhooks/stripe
```

### Analytics Endpoints

```typescript
GET /api/analytics/dashboard
GET /api/analytics/engagement
GET /api/analytics/performance
GET /api/analytics/cohorts
GET /api/analytics/realtime
POST /api/analytics/custom
POST /api/analytics/events
```

### User Management Endpoints

```typescript
GET /api/user-management/all (SaaS Owner only)
GET /api/user-management/tenant/:tenantId
POST /api/user-management/
PUT /api/user-management/:userId
DELETE /api/user-management/:userId
POST /api/user-management/bulk
POST /api/user-management/:userId/reset-password
GET /api/user-management/tenant/:tenantId/statistics
```

## Environment Setup

### Required Environment Variables

```bash
# Copy example environment file
cp .env.example .env
```

Key variables:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret (32+ characters)
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASS`: Email configuration

### Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Type checking
npm run type-check

# Linting
npm run lint
```

### Production Setup

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Security Features

### Rate Limiting
- General API: 1000 requests/15 min
- Authentication: 5 requests/15 min  
- Sensitive operations: 50 requests/15 min

### Input Validation
- XSS protection on all inputs
- SQL injection prevention
- File upload restrictions
- Request size limiting

### Monitoring
- Activity logging for all actions
- Suspicious activity detection
- System performance metrics
- Error tracking and alerts

## Database Schema

### Collections
- `saasowneraccounts` - Platform administrators
- `schooladminaccounts` - School administrators  
- `teacheraccounts` - Teaching staff
- `studentaccounts` - Students
- `parentaccounts` - Parents
- `schools` - School information
- `subscriptions` - Billing subscriptions
- `subscriptionplans` - Available plans
- `invoices` - Billing invoices
- `payments` - Payment records
- `activitylogs` - User activity tracking
- `systemmetrics` - System performance data

### Indexes
Optimized indexes for:
- Multi-tenant queries (`tenantId`)
- User lookups (`loginId`, `email`)
- Time-series data (`timestamp`, `createdAt`)
- Billing queries (`stripeCustomerId`, `status`)

## Monitoring & Analytics

### Key Metrics Tracked
- **Business Metrics**: MRR, ARR, churn rate, ARPU
- **User Metrics**: DAU, MAU, retention rates
- **System Metrics**: Response times, error rates, uptime
- **Security Metrics**: Failed logins, suspicious activities

### Real-time Dashboards
- SaaS Owner dashboard with KPIs
- School-level analytics for admins
- System health monitoring
- Revenue and growth tracking

## Testing

### Test Structure
```bash
tests/
├── unit/           # Unit tests
├── integration/    # Integration tests
├── e2e/           # End-to-end tests
└── fixtures/      # Test data
```

### Running Tests
```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Deployment

### Docker Support
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5001
CMD ["npm", "start"]
```

### Production Considerations
- Set up MongoDB replica set
- Configure Redis for session storage
- Set up proper logging (Winston)
- Configure monitoring (New Relic, DataDog)
- Set up SSL/TLS certificates
- Configure CDN for static assets

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run linting and tests
6. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation wiki

---

Built with ❤️ for educational institutions worldwide.