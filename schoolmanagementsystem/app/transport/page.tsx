import { AdminLayout } from "@/components/layouts/AdminLayout"
import { TransportManagement } from "@/components/transport/transport-management"

export default function TransportPage() {
  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Transport Management</h1>
        <p className="text-muted-foreground">Manage school transport routes, vehicles, and schedules</p>
      </div>
      <TransportManagement />
    </AdminLayout>
  )
}
