"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { FeeDashboard } from "@/components/fees/fee-dashboard"

export default function FeeCollectionPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Fee Collection</h1>
          <p className="text-muted-foreground">Manage bulk fee collection and payment processing</p>
        </div>
        <FeeDashboard defaultTab="adjustments" />
      </div>
    </AdminLayout>
  )
}
