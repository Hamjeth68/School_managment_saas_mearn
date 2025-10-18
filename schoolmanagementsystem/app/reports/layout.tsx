"use client"

import type { ReactNode } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { ReportsSidebar } from "@/components/reports/reports-sidebar"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default function ReportsSegmentLayout({ children }: { children: ReactNode }) {
  return (
    <AdminLayout>
      {/* Two-column layout inside the AdminLayout content area */}
      <div className="flex gap-6">
        <ReportsSidebar />
        <section className="flex-1 min-w-0">
          {/* Mobile subnav hint: the sidebar is hidden on small screens, so content remains accessible */}
          <div className="md:hidden mb-4 px-1">
            <p className="text-sm text-muted-foreground">Use the main menu to navigate report sections on mobile.</p>
          </div>
          <ProtectedRoute allowedRoles={["admin", "teacher"]}>{children}</ProtectedRoute>
        </section>
      </div>
    </AdminLayout>
  )
}
