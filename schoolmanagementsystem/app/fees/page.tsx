"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { ComprehensiveFeDashboard } from "@/components/fees/comprehensive-fee-dashboard"

export default function FeesPage() {
  return (
    <AdminLayout>
      <ComprehensiveFeDashboard />
    </AdminLayout>
  )
}
