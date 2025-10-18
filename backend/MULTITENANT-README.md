# Multi-Tenant School Management SaaS

This document describes the multi-tenant architecture implemented for the School Management SaaS platform.

## Overview

The system supports multiple schools (tenants) with complete data isolation and role-based access control. Each school operates independently while sharing the same application infrastructure.

## User Roles & Hierarchy

### 1. SaaS Owner
- **Highest level access**
- Can create and manage School Admin accounts
- Access to platform-wide analytics and settings
- Can manage subscriptions and billing
- Tenant ID: `"saas_platform"`

### 2. School Admin
- **School-level administrator**
- Can create Teacher and Parent accounts within their school
- Manages school settings and configurations
- Has access to all school data within their tenant
- Each school has its own unique `tenantId`

### 3. Teacher
- **Teaching staff**
- Can access student data and academic information
- Can manage classes and grades
- Limited to their school's data only

### 4. Parent
- **Student guardians**
- Can view their children's academic information
- Can communicate with teachers
- Access limited to their associated students

### 5. Student
- **Students**
- Can access their own academic information
- Can view assignments and grades
- Limited access to personal data only

## Database Schema

### Tenant Isolation
All main data models include a `tenantId` field:
- `Student` - includes `tenantId`
- `Teacher` - includes `tenantId` 
- `Parent` - includes `tenantId`
- All other school-related models

### Account Management
Separate account collections for each role:
- `SaasOwnerAccount` - Platform administrators
- `SchoolAdminAccount` - School administrators  
- `TeacherAccount` - Teaching staff
- `ParentAccount` - Parent/guardian accounts
- `StudentAccount` - Student accounts

### School/Tenant Management
- `School` - Stores school information and settings
- Each school has a unique `tenantId`
- Contains subscription and billing information

## Authentication & Authorization

### JWT Token Structure
```javascript
{
  sub: "user_id",
  role: "saas_owner" | "school_admin" | "teacher" | "parent" | "student",
  loginId: "user@email.com", 
  tenantId: "unique_tenant_id",
  schoolId?: "school_id", // For school_admin role
  permissions?: ["permission1", "permission2"] // Role-based permissions
}
```

### Middleware
- `requireAuth` - Validates JWT token
- `requireRole(...roles)` - Checks user role
- `requireTenantAccess` - Ensures tenant isolation
- `requirePermission(permission)` - Checks specific permissions
- `tenantMiddleware` - Extracts tenant from JWT token

## API Endpoints

### User Management
- `POST /api/users/createSchoolAdmin` - SaaS Owner creates School Admin
- `POST /api/users/createTeacher` - School Admin creates Teacher
- `POST /api/users/createParent` - School Admin creates Parent
- `POST /api/users/register` - Backward compatibility endpoint

### Authentication
- `POST /api/session/login` - Login for all user types
- `POST /api/session/logout` - Logout
- `GET /api/session/me` - Get current user info

## Setup Instructions

### 1. Initial Setup
Run the setup script to create the first SaaS Owner:
```bash
node setup-saas-owner.js
```

This creates:
- SaaS Owner account: `admin@saas-platform.com`
- Password: `admin123!@#` (change in production!)

### 2. Create Test Environment
```bash
node setup-saas-owner.js --with-test-school
```

This creates both SaaS Owner and a test School Admin.

### 3. Environment Variables
Ensure your `.env` file includes:
```
MONGODB_URI=mongodb://localhost:27017/school-management
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

## Usage Flow

### 1. SaaS Owner Login
```javascript
POST /api/session/login
{
  "loginId": "admin@saas-platform.com",
  "password": "admin123!@#"
}
```

### 2. Create School Admin
```javascript
POST /api/users/createSchoolAdmin
Authorization: Bearer <saas_owner_token>
{
  "firstName": "John",
  "lastName": "Smith", 
  "email": "admin@school.edu",
  "password": "schooladmin123",
  "schoolName": "Example High School",
  "schoolInfo": {
    "address": {
      "street": "123 Education St",
      "city": "Learning City",
      "state": "Education State",
      "zipCode": "12345",
      "country": "USA"
    }
  }
}
```

### 3. School Admin Creates Teacher
```javascript
POST /api/users/createTeacher
Authorization: Bearer <school_admin_token>
{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane.doe@school.edu", 
  "password": "teacher123",
  "employeeId": "T001",
  "department": "Mathematics",
  "subjects": ["Algebra", "Geometry"]
}
```

### 4. School Admin Creates Parent
```javascript
POST /api/users/createParent
Authorization: Bearer <school_admin_token>
{
  "firstName": "Robert",
  "lastName": "Johnson",
  "email": "robert.johnson@email.com",
  "password": "parent123", 
  "phone": "+1555444333",
  "relationship": "father",
  "studentIds": ["student_id_1", "student_id_2"]
}
```

## Security Features

### Tenant Isolation
- All database queries automatically filtered by `tenantId`
- JWT tokens contain tenant information
- Middleware enforces tenant boundaries
- SaaS Owner can access all tenants, others cannot

### Role-Based Access Control
- Each role has specific permissions
- Endpoints protected by role requirements
- Actions logged with audit trails
- Password policies enforced

### Data Protection
- Strong password hashing (bcrypt with 12 rounds)
- JWT tokens with expiration
- Account lockout after failed attempts
- Two-factor authentication support

## Testing

### Run Multi-tenant Tests
```bash
node test-multitenant.js
```

This tests:
- SaaS Owner can create School Admins ✅
- School Admins can create Teachers/Parents ✅  
- Tenant isolation works correctly 🔒
- Role-based access control enforced 🛡️

### Manual Testing Checklist
- [ ] SaaS Owner can login
- [ ] SaaS Owner can create School Admin
- [ ] School Admin can login
- [ ] School Admin can create Teachers
- [ ] School Admin can create Parents
- [ ] Teachers cannot access other schools' data
- [ ] Parents cannot access other students' data
- [ ] Role permissions are enforced

## Production Considerations

### Security
- Change default SaaS Owner password
- Use strong JWT secrets
- Enable HTTPS in production
- Set up proper CORS policies
- Implement rate limiting

### Scaling
- Consider database sharding by tenant
- Implement caching strategies
- Set up proper monitoring
- Plan for multi-region deployment

### Monitoring
- Log all tenant access
- Monitor for data leakage
- Track performance by tenant
- Set up alerting for security events

## Troubleshooting

### Common Issues

1. **Tenant data leakage**
   - Check all queries include `tenantId` filter
   - Verify middleware order in routes
   - Review JWT token tenant assignment

2. **Permission denied errors**  
   - Verify user role in JWT token
   - Check required permissions for endpoint
   - Ensure middleware is applied correctly

3. **Login failures**
   - Check account exists in correct tenant
   - Verify password hashing matches
   - Check account is not locked

### Debug Tips
- Use the test script to verify functionality
- Check JWT token contents with debugger
- Monitor database queries for tenant filtering
- Review audit logs for access patterns

## Migration Guide

If migrating from single-tenant to multi-tenant:

1. Add `tenantId` field to all models
2. Create default tenant for existing data
3. Update all database queries to include tenant filter
4. Implement new authentication system
5. Test thoroughly with multiple tenants

## API Reference

For complete API documentation, see the individual controller files and route definitions.