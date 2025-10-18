# TaksilaSys Admin - Super Admin Command Center

A production-grade Next.js 15 application for managing a multi-tenant School SaaS platform. This admin dashboard provides comprehensive tools for tenant management, billing, security, and operations.

## 🚀 Features

### Dashboard & Analytics
- **KPI Cards**: MRR, ARR, Active Tenants, DAU/MAU, Churn Rate, ARPU
- **Revenue Charts**: Area charts showing revenue trends
- **System Health**: Real-time monitoring of API performance and uptime
- **Activity Feed**: Recent tenant activities and system events

### Tenant Management
- **Comprehensive Table**: Sortable, filterable tenant list with pagination
- **Tenant Details**: Multi-tab interface with overview, users, subscriptions, usage, invoices, webhooks, audit logs, and settings
- **Bulk Operations**: Suspend/resume tenants, change plans, export data
- **Impersonation**: Secure tenant impersonation with audit logging

### Security & Compliance
- **Audit Logging**: Complete activity tracking with filtering and export
- **MFA Management**: Monitor and manage multi-factor authentication
- **Data Residency**: Configure data storage locations
- **Role Management**: User role assignment and permissions

### Billing & Subscriptions
- **Plan Management**: Change tenant plans with prorated billing
- **Invoice Management**: View, download, and resend invoices
- **Usage Tracking**: Monitor storage, API calls, SMS usage
- **Add-ons**: Manage additional services and overages

### Webhooks & Integrations
- **Endpoint Management**: Configure webhook endpoints
- **Delivery Tracking**: Monitor webhook delivery status and retry failed attempts
- **Payload Inspection**: View request/response details

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: TanStack Query for server state
- **Tables**: TanStack Table with sorting, filtering, pagination
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form + Zod validation
- **Theme**: next-themes for dark/light mode
- **Mocking**: MSW (Mock Service Worker) for API simulation

## 🎨 Design System

### Brand Colors
- **Royal Indigo**: `#2E2A5A` - Primary brand color
- **Ashoka Blue**: `#0B5FA5` - Secondary accent
- **Leaf Gold**: `#C79A2B` - Warning/highlight color
- **Sandstone**: `#D7C6A3` - Neutral accent
- **Ivory**: `#FAF7F1` - Light background

### Components
- Fully accessible shadcn/ui components
- Custom KPI cards with trend indicators
- Responsive data tables with advanced filtering
- Interactive charts with tooltips
- Loading skeletons and empty states

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── tenants/          # Tenant management pages
│   │   └── [id]/         # Tenant detail pages with tabs
│   └── layout.tsx        # Root layout
├── components/           # Reusable components
│   ├── layout/          # Layout components (sidebar, header)
│   ├── tenants/         # Tenant-specific components
│   └── ui/              # shadcn/ui components
├── lib/                 # Utilities and configurations
│   ├── mocks/          # MSW mock handlers and data
│   ├── types.ts        # TypeScript type definitions
│   └── schemas.ts      # Zod validation schemas
└── README.md
\`\`\`

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies**:
\`\`\`bash
git clone <repository-url>
cd taksilasys-admin
npm install
\`\`\`

2. **Set up environment variables**:
\`\`\`bash
cp .env.example .env.local
\`\`\`

3. **Start the development server**:
\`\`\`bash
npm run dev
\`\`\`

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Playwright tests

## 🔧 Configuration

### Mock API vs Real API

The application uses MSW for mocking APIs during development. To switch to a real API:

1. Update `.env.local`:
\`\`\`env
NEXT_PUBLIC_MOCK_API=false
NEXT_PUBLIC_API_BASE_URL=https://api.taksilasys.com
\`\`\`

2. The application will automatically disable MSW and use real API endpoints.

### Customization

- **Brand Colors**: Update `tailwind.config.ts` brand color tokens
- **Mock Data**: Modify files in `lib/mocks/data.ts`
- **API Endpoints**: Update handlers in `lib/mocks/handlers.ts`
- **Components**: All components are customizable in the `components/` directory

## 🧪 Testing

### Playwright E2E Tests

Basic smoke tests are included:

\`\`\`bash
npm run test
\`\`\`

Test scenarios:
- Navigate to tenants list
- Open tenant details
- Change tenant plan
- Verify success notifications

## 🔒 Security Features

### Frontend Security Headers
- Content Security Policy (CSP) stubs
- HTTP Strict Transport Security (HSTS)
- X-Frame-Options protection

### Authentication & Authorization
- Admin-only middleware placeholder
- Re-authentication modals for sensitive actions
- Audit logging for all administrative actions

### Data Protection
- Secure impersonation with reason logging
- Data residency configuration
- Export and deletion capabilities

## 📊 Key Features Walkthrough

### Dashboard
- Real-time KPIs with trend indicators
- Revenue visualization with area charts
- System health monitoring
- Recent activity feed

### Tenant Management
- Advanced data table with sorting, filtering, and pagination
- Bulk operations for efficiency
- Detailed tenant profiles with tabbed interface
- Secure impersonation capabilities

### Billing & Usage
- Comprehensive invoice management
- Usage tracking with visual progress indicators
- Plan change workflows with prorated billing
- Add-on and overage management

### Security & Audit
- Complete audit trail with filtering
- User role and MFA management
- Webhook delivery monitoring
- Data export and deletion tools

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The application is a standard Next.js app and can be deployed to any platform supporting Node.js:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Docker

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is proprietary software for TaksilaSys. All rights reserved.

## 🆘 Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation in `/docs` (if available)

---

**Built with ❤️ for TaksilaSys Education Platform**
