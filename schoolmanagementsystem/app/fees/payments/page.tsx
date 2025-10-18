"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { FeeDashboard } from "@/components/fees/fee-dashboard"

export default function PaymentRecordsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Payment Records</h1>
          <p className="text-muted-foreground">View and manage all payment transactions</p>
        </div>
        <FeeDashboard defaultTab="payment-history" />
      </div>
    </AdminLayout>
  )
}
