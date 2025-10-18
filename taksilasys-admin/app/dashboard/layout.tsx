"use client"

import { withAuth } from "@/lib/backend-auth-context"
import { DashboardLayout } from "@/components/layout/dashboard-layout"

function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>
}

export default withAuth(Layout, {
  requiredRoles: ['saas_owner'],
  redirectTo: '/login'
})
