import { AdminLayout } from "@/components/layouts/AdminLayout"
import { UserManagement } from "@/components/settings/user-management"

export default function UsersSettingsPage() {
  return (
    <AdminLayout>
      <UserManagement />
    </AdminLayout>
  )
}
