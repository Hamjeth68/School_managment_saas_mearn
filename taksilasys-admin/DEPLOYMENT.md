# TaksilaSys-Admin Production Deployment Guide

This guide covers deploying the TaksilaSys-Admin frontend to production with real backend integration.

## Prerequisites

- Node.js 18+ and npm/yarn
- A production backend API (from the previous backend setup)
- Domain name and SSL certificates
- Cloud hosting provider (Vercel, Netlify, AWS, etc.)

## Environment Configuration

### 1. Frontend Environment Variables

Copy `.env.example` to `.env.local` (for local development) or configure environment variables in your hosting provider:

```bash
# Production API Configuration
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_BACKEND_URL=https://api.yourdomain.com

# Authentication
NEXTAUTH_URL=https://admin.yourdomain.com
NEXTAUTH_SECRET=your-very-secure-secret-key

# Optional: Multiple backend URLs for fallback
NEXT_PUBLIC_FALLBACK_URLS=https://api-backup.yourdomain.com,https://api-2.yourdomain.com

# Environment
NODE_ENV=production
NEXT_PUBLIC_MOCK_API=false
```

### 2. Build Configuration

Update `next.config.js` for production:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // For Docker deployments
  typescript: {
    ignoreBuildErrors: false, // Ensure type safety
  },
  eslint: {
    ignoreDuringBuilds: false, // Ensure code quality
  },
  experimental: {
    serverActions: true,
  },
  images: {
    domains: ['api.yourdomain.com'], // Add your API domain for images
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Build and Deploy:**
   ```bash
   # Build the application
   npm run build
   
   # Deploy to Vercel
   vercel --prod
   ```

3. **Configure Environment Variables:**
   - Go to Vercel Dashboard → Project Settings → Environment Variables
   - Add all production environment variables
   - Redeploy after adding variables

### Option 2: Netlify

1. **Build the application:**
   ```bash
   npm run build
   npm run export  # If using static export
   ```

2. **Deploy via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=out
   ```

### Option 3: Docker Deployment

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine AS builder
   
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   
   COPY . .
   RUN npm run build
   
   FROM node:18-alpine AS runner
   WORKDIR /app
   
   RUN addgroup --system --gid 1001 nodejs
   RUN adduser --system --uid 1001 nextjs
   
   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
   COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
   
   USER nextjs
   
   EXPOSE 3000
   
   ENV PORT 3000
   
   CMD ["node", "server.js"]
   ```

2. **Build and run:**
   ```bash
   docker build -t taksilasys-admin .
   docker run -p 3000:3000 --env-file .env taksilasys-admin
   ```

### Option 4: Manual Server Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Copy files to server:**
   ```bash
   # Copy built files to your server
   scp -r .next/* user@server:/path/to/app/
   scp package.json user@server:/path/to/app/
   ```

3. **Install dependencies and start:**
   ```bash
   # On server
   npm ci --only=production
   npm start
   ```

## Production Checklist

### Security
- [ ] HTTPS enabled with valid SSL certificate
- [ ] Environment variables are secure (no secrets in code)
- [ ] CORS configured properly on backend
- [ ] Rate limiting implemented
- [ ] Authentication tokens are HTTP-only cookies

### Performance
- [ ] Static assets optimized and compressed
- [ ] CDN configured for static assets
- [ ] Database queries optimized
- [ ] Proper caching headers set
- [ ] Bundle size analyzed and optimized

### Monitoring
- [ ] Error tracking setup (Sentry, etc.)
- [ ] Performance monitoring enabled
- [ ] Uptime monitoring configured
- [ ] Log aggregation setup

### Backend Integration
- [ ] Backend API is production-ready and deployed
- [ ] Database is properly configured and backed up
- [ ] API endpoints return correct data format
- [ ] Authentication flow works end-to-end
- [ ] File uploads (if any) work in production

## Testing Production Build

Before deploying, test the production build locally:

```bash
# Build for production
npm run build

# Start production server locally
npm start

# Or serve static files (if using static export)
npx serve out
```

Test the following functionality:
- [ ] Login/logout works
- [ ] Dashboard loads real data
- [ ] School/tenant management functions work
- [ ] All API calls return real data
- [ ] Error handling works properly

## Post-Deployment Verification

After deployment, verify:

1. **Frontend is accessible:**
   ```bash
   curl -I https://admin.yourdomain.com
   ```

2. **API connectivity:**
   - Check browser network tab for successful API calls
   - Verify no CORS errors in console
   - Test login functionality

3. **Data integrity:**
   - Verify dashboard shows real metrics
   - Test school creation/editing
   - Check user management functionality

## Troubleshooting Common Issues

### CORS Errors
- Ensure backend CORS is configured with frontend domain
- Check that API URLs are correct in environment variables

### Authentication Issues
- Verify JWT tokens are being set as HTTP-only cookies
- Check that authentication endpoints return correct user data
- Ensure session persistence works across page refreshes

### API Connection Failures
- Check backend server is running and accessible
- Verify firewall/security group rules allow connections
- Test API endpoints directly with curl/Postman

### Build Failures
- Check for TypeScript errors: `npm run type-check`
- Verify all dependencies are installed: `npm ci`
- Check for ESLint errors: `npm run lint`

## Monitoring and Maintenance

### Health Checks
Set up monitoring for:
- Frontend availability
- API response times
- Error rates
- User login success rates

### Updates
- Regularly update dependencies
- Monitor for security vulnerabilities
- Test updates in staging before production

### Backups
- Regular database backups
- Environment variable backups
- SSL certificate renewal reminders

## Performance Optimization

### Frontend Optimizations
```bash
# Analyze bundle size
npm run analyze

# Check for unused dependencies
npm run depcheck

# Optimize images
npm run optimize-images
```

### Caching Strategy
- Static assets: Long-term caching
- API responses: Short-term caching with revalidation
- User-specific data: No caching or session-based caching

## Support and Maintenance

For ongoing support:
1. Monitor error logs and user feedback
2. Set up automated deployment pipelines
3. Implement feature flags for gradual rollouts
4. Maintain documentation and deployment runbooks

---

This production deployment ensures your TaksilaSys-Admin frontend is properly connected to the real backend with all mock data replaced by live data from your APIs.