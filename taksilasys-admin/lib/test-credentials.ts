/**
 * Test credentials for backend authentication
 * This file contains the SaaS owner credentials for development and testing
 */

export const TEST_CREDENTIALS = {
  // SaaS Owner credentials from backend setup
  SAAS_OWNER: {
    loginId: 'abhinandmaurya',
    password: 'Abhi@1602',
    email: 'abhinandmaurya@saas-platform.com',
    role: 'saas_owner',
    tenantId: 'saas_platform'
  },
  
  // Test school admin credentials (if needed)
  SCHOOL_ADMIN: {
    loginId: 'admin@testschool.edu',
    password: 'school123',
    email: 'admin@testschool.edu',
    role: 'school_admin',
    tenantId: 'test-school-tenant'
  }
}

// Auto-login for development mode
export const AUTO_LOGIN_CREDENTIALS = TEST_CREDENTIALS.SAAS_OWNER