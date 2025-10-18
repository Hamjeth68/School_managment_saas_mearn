"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { FeeDashboard } from "@/components/fees/fee-dashboard"

export default function ScholarshipsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Scholarships & Discounts</h1>
          <p className="text-muted-foreground">Manage student scholarships, discounts, and fee waivers</p>
        </div>
        <FeeDashboard defaultTab="adjustments" />
      </div>
    </AdminLayout>
  )
}
