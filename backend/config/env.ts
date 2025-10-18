import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config({ path: './.env' });

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/school-management',
  JWT_SECRET: process.env.JWT_SECRET || 'your-jwt-secret-here',
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',
  
  // Stripe configuration
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY || '',
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || '',
  
  // Frontend URL for redirects
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  
  // Email configuration (for password resets, etc.)
  EMAIL_HOST: process.env.EMAIL_HOST || '',
  EMAIL_PORT: process.env.EMAIL_PORT || '587',
  EMAIL_USER: process.env.EMAIL_USER || '',
  EMAIL_PASS: process.env.EMAIL_PASS || '',
  EMAIL_FROM: process.env.EMAIL_FROM || 'noreply@yourapp.com',
  
  // Security settings
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://localhost:3001',
  SESSION_SECRET: process.env.SESSION_SECRET || 'your-session-secret-here',
  
  // Monitoring and logging
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  ENABLE_ANALYTICS: process.env.ENABLE_ANALYTICS !== 'false',
} as const;
