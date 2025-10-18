"use client"

import { AdminLayout } from "@/components/layouts/AdminLayout"
import { FeeTemplateManager } from "@/components/fees/fee-template-manager"

export default function FeeTemplatesPage() {
  return (
    <AdminLayout>
      <FeeTemplateManager />
    </AdminLayout>
  )
}
