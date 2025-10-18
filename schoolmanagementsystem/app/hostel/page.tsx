import { AdminLayout } from "@/components/layouts/AdminLayout"
import { HostelManagement } from "@/components/hostel/hostel-management"

export default function HostelPage() {
  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-foreground">Hostel Management</h1>
        <p className="text-muted-foreground">Manage hostel rooms, students, mess, and maintenance</p>
      </div>
      <HostelManagement />
    </AdminLayout>
  )
}
