"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Database, BarChart3, LineChart, PieChart, Table, Save, Share, Download, Clock, Play } from "lucide-react"
import { ReportBuilder } from "@/components/reports/report-builder"
import { ReportPreview } from "@/components/reports/report-preview"
import { SaveReportDialog } from "@/components/reports/save-report-dialog"
import { ShareReportDialog } from "@/components/reports/share-report-dialog"
import { ScheduleReportDialog } from "@/components/reports/schedule-report-dialog"

const datasets = [
  { id: "attendance", name: "Attendance", icon: "👥", description: "Student attendance records" },
  { id: "fees", name: "Fees", icon: "💰", description: "Fee collection and payments" },
  { id: "exams", name: "Exams", icon: "📝", description: "Exam results and grades" },
  { id: "assignments", name: "Assignments", icon: "📋", description: "Assignment submissions and grades" },
  { id: "library", name: "Library", icon: "📚", description: "Book borrowing and returns" },
  { id: "transport", name: "Transport", icon: "🚌", description: "Bus routes and tracking" },
  { id: "hostel", name: "Hostel", icon: "🏠", description: "Hostel occupancy and management" },
  { id: "users", name: "Users", icon: "👤", description: "Students, teachers, and staff" },
]

const chartTypes = [
  { id: "line", name: "Line Chart", icon: LineChart, description: "Show trends over time" },
  { id: "bar", name: "Bar Chart", icon: BarChart3, description: "Compare categories" },
  { id: "area", name: "Area Chart", icon: LineChart, description: "Show cumulative data" },
  { id: "donut", name: "Donut Chart", icon: PieChart, description: "Show proportions" },
  { id: "stacked", name: "Stacked Chart", icon: BarChart3, description: "Show composition" },
  { id: "table", name: "Table", icon: Table, description: "Show detailed data" },
]

export default function ReportsStudioPage() {
  const [selectedDataset, setSelectedDataset] = useState("")
  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [filters, setFilters] = useState<any[]>([])
  const [groupBy, setGroupBy] = useState("")
  const [sortBy, setSortBy] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const [topN, setTopN] = useState("")
  const [dateRange, setDateRange] = useState({ from: "", to: "" })
  const [chartType, setChartType] = useState("bar")
  const [reportName, setReportName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [showShareDialog, setShowShareDialog] = useState(false)
  const [showScheduleDialog, setShowScheduleDialog] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("dataset")) setSelectedDataset(params.get("dataset") || "")
    if (params.get("fields")) setSelectedFields(params.get("fields")?.split(",") || [])
    if (params.get("chartType")) setChartType(params.get("chartType") || "bar")
    if (params.get("groupBy")) setGroupBy(params.get("groupBy") || "")
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (selectedDataset) params.set("dataset", selectedDataset)
    if (selectedFields.length) params.set("fields", selectedFields.join(","))
    if (chartType) params.set("chartType", chartType)
    if (groupBy) params.set("groupBy", groupBy)

    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.replaceState({}, "", newUrl)
  }, [selectedDataset, selectedFields, chartType, groupBy])

  const handleRunReport = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1500)
  }

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,Name,Value,Date\nSample,100,2024-01-01"
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `${reportName || "report"}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleExportPDF = () => {
    console.log("Exporting PDF report...")
  }

  return (
    <AdminLayout>
      <div className="container mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Reports Studio</h1>
          <p className="text-muted-foreground">Build custom reports with our no-code report builder</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Report Builder Panel */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                Dataset
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedDataset} onValueChange={setSelectedDataset}>
                <SelectTrigger>
                  <SelectValue placeholder="Select dataset" />
                </SelectTrigger>
                <SelectContent>
                  {datasets.map((dataset) => (
                    <SelectItem key={dataset.id} value={dataset.id}>
                      <div className="flex items-center gap-2">
                        <span>{dataset.icon}</span>
                        <div>
                          <div className="font-medium">{dataset.name}</div>
                          <div className="text-xs text-muted-foreground">{dataset.description}</div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {selectedDataset && (
            <ReportBuilder
              dataset={selectedDataset}
              selectedFields={selectedFields}
              onFieldsChange={setSelectedFields}
              filters={filters}
              onFiltersChange={setFilters}
              groupBy={groupBy}
              onGroupByChange={setGroupBy}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              sortOrder={sortOrder}
              onSortOrderChange={setSortOrder}
              topN={topN}
              onTopNChange={setTopN}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
            />
          )}

          {/* Chart Type Selection */}
          {selectedDataset && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Visualization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {chartTypes.map((type) => (
                    <Button
                      key={type.id}
                      variant={chartType === type.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setChartType(type.id)}
                      className="h-auto p-2 flex flex-col items-center gap-1"
                    >
                      <type.icon className="h-4 w-4" />
                      <span className="text-xs">{type.name}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          {selectedDataset && (
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button onClick={handleRunReport} disabled={isLoading} className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  {isLoading ? "Running..." : "Run Report"}
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={() => setShowSaveDialog(true)}>
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowShareDialog(true)}>
                    <Share className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
                <Button variant="outline" size="sm" onClick={() => setShowScheduleDialog(true)} className="w-full">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule Delivery
                </Button>
                <Separator />
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={handleExportCSV}>
                    <Download className="h-4 w-4 mr-1" />
                    CSV
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleExportPDF}>
                    <Download className="h-4 w-4 mr-1" />
                    PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Report Preview */}
        <div className="lg:col-span-3">
          {selectedDataset ? (
            <ReportPreview
              dataset={selectedDataset}
              fields={selectedFields}
              filters={filters}
              groupBy={groupBy}
              sortBy={sortBy}
              sortOrder={sortOrder}
              topN={topN}
              dateRange={dateRange}
              chartType={chartType}
              isLoading={isLoading}
            />
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">Select a Dataset</h3>
                <p>Choose a dataset from the left panel to start building your report</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Dialogs */}
      <SaveReportDialog
        open={showSaveDialog}
        onOpenChange={setShowSaveDialog}
        reportName={reportName}
        onReportNameChange={setReportName}
        reportConfig={{
          dataset: selectedDataset,
          fields: selectedFields,
          filters,
          groupBy,
          sortBy,
          sortOrder,
          topN,
          dateRange,
          chartType,
        }}
      />

      <ShareReportDialog
        open={showShareDialog}
        onOpenChange={setShowShareDialog}
        reportConfig={{
          dataset: selectedDataset,
          fields: selectedFields,
          filters,
          groupBy,
          sortBy,
          sortOrder,
          topN,
          dateRange,
          chartType,
        }}
      />

      <ScheduleReportDialog
        open={showScheduleDialog}
        onOpenChange={setShowScheduleDialog}
        reportConfig={{
          dataset: selectedDataset,
          fields: selectedFields,
          filters,
          groupBy,
          sortBy,
          sortOrder,
          topN,
          dateRange,
          chartType,
        }}
      />
      </div>
    </AdminLayout>
  )
}
