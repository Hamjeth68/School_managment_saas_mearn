/**
 * Development setup utilities
 * Use this to create seed users and test data
 */

export const DEV_USERS = {
  saasOwner: {
    loginId: 'abhinandmaurya',
    email: 'abhinandmaurya@saas-platform.com',
    password: 'Abhi@1602',
    firstName: 'Abhinand',
    lastName: 'Maurya',
    role: 'saas_owner' as const
  }
} as const;

/**
 * Development credentials for initial setup
 * Note: In production, these should be created through proper admin setup
 */
export const getInitialSaaSOwnerCredentials = () => DEV_USERS.saasOwner;
