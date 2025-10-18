import { ReportsDashboard } from "@/components/reports/reports-dashboard"

export default function ReportsPage() {
  return (
    <>
      <div className="mb-6 flex items-center gap-2">
        {/* Icon kept in the layout sidebar header; title shown here */}
        <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
      </div>
      <p className="text-muted-foreground">Explore comprehensive reports and data analytics for school operations.</p>
      <ReportsDashboard />
    </>
  )
}
