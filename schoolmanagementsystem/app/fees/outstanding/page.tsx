"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { FeeDashboard } from "@/components/fees/fee-dashboard"

export default function OutstandingFeesPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Outstanding Fees</h1>
          <p className="text-muted-foreground">Track and manage pending and overdue fee payments</p>
        </div>
        <FeeDashboard defaultTab="fee-structure" />
      </div>
    </AdminLayout>
  )
}
