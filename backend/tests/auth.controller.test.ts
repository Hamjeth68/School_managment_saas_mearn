import request from 'supertest';
import express from 'express';
import { SaasOwnerAccount } from '../models/Account.js';
import { hashPassword } from '../utils/password.js';
import authRouter from '../routes/auth.routes.js';

const app = express();
app.use(express.json());
app.use('/api/auth', authRouter);

describe('Auth Controller', () => {
  describe('POST /api/auth/login', () => {
    it('should login successfully with valid credentials', async () => {
      // Create a test SaaS owner
      const hashedPassword = await hashPassword('password123');
      const saasOwner = await SaasOwnerAccount.create({
        loginId: 'admin@test.com',
        email: 'admin@test.com',
        passwordHash: hashedPassword,
        firstName: 'Test',
        lastName: 'Admin',
        tenantId: 'saas_platform',
        isActive: true,
      });

      const response = await request(app)
        .post('/api/auth/login')
        .send({
          loginId: 'admin@test.com',
          password: 'password123',
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Login successful');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('id');
      expect(response.body.user).toHaveProperty('role', 'saas_owner');
      expect(response.headers['set-cookie']).toBeDefined();
    });

    it('should fail login with invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          loginId: 'nonexistent@test.com',
          password: 'wrongpassword',
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error', 'Invalid credentials');
    });

    it('should fail login with missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          loginId: 'test@test.com',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Login ID and password are required');
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should logout successfully', async () => {
      const response = await request(app)
        .post('/api/auth/logout');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Logout successful');
    });
  });

  describe('POST /api/auth/request-password-reset', () => {
    it('should handle password reset request', async () => {
      // Create a test user
      const hashedPassword = await hashPassword('password123');
      await SaasOwnerAccount.create({
        loginId: 'reset@test.com',
        email: 'reset@test.com',
        passwordHash: hashedPassword,
        firstName: 'Test',
        lastName: 'User',
        tenantId: 'saas_platform',
        isActive: true,
      });

      const response = await request(app)
        .post('/api/auth/request-password-reset')
        .send({
          loginId: 'reset@test.com',
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
      // In development/test mode, reset token is returned
      if (process.env.NODE_ENV !== 'production') {
        expect(response.body).toHaveProperty('resetToken');
      }
    });
  });

  describe('POST /api/auth/reset-password', () => {
    it('should reset password with valid token', async () => {
      // Create a test user with reset token
      const hashedPassword = await hashPassword('password123');
      const resetToken = 'valid-reset-token';
      const resetExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      await SaasOwnerAccount.create({
        loginId: 'reset@test.com',
        email: 'reset@test.com',
        passwordHash: hashedPassword,
        firstName: 'Test',
        lastName: 'User',
        tenantId: 'saas_platform',
        isActive: true,
        passwordResetToken: resetToken,
        passwordResetExpiry: resetExpiry,
      });

      const response = await request(app)
        .post('/api/auth/reset-password')
        .send({
          token: resetToken,
          newPassword: 'newpassword123',
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Password reset successfully');
    });

    it('should fail with invalid token', async () => {
      const response = await request(app)
        .post('/api/auth/reset-password')
        .send({
          token: 'invalid-token',
          newPassword: 'newpassword123',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Invalid or expired reset token');
    });
  });
});