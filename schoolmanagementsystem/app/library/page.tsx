import { AdminLayout } from "@/components/layouts/AdminLayout"
import { LibraryManagement } from "@/components/library/library-management"

export default function LibraryPage() {
  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Library Management</h1>
        <p className="text-muted-foreground">Manage books, issues, and library operations</p>
      </div>
      <LibraryManagement />
    </AdminLayout>
  )
}
