"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { 
  Download, 
  FileText, 
  BarChart3, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  Users,
  DollarSign,
  Filter,
  Search,
  Eye,
  Mail
} from "lucide-react"
import { PermissionWrapper, FeePermissions } from "./fee-permissions"
import type { FeeReport } from "@/types/student"

export function FeeReports() {
  const [selectedReportType, setSelectedReportType] = useState<string>("")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})
  const [filters, setFilters] = useState({
    grade: "",
    section: "",
    paymentStatus: "",
    feeCategory: ""
  })
  const [generatedReports, setGeneratedReports] = useState<FeeReport[]>([])
  const [loading, setLoading] = useState(false)

  // Mock data for demonstration
  const mockReports: FeeReport[] = [
    {
      id: "report-001",
      reportType: "collection",
      parameters: { dateRange: "2024-08-01 to 2024-08-31", grade: "all" },
      generatedBy: "admin",
      generatedAt: new Date("2024-09-01"),
      data: { totalCollection: 500000, totalStudents: 150 },
      format: "pdf",
      filePath: "/reports/collection-aug-2024.pdf",
      scheduledReport: false,
      emailSent: true,
      recipients: ["principal@school.com", "accountant@school.com"]
    },
    {
      id: "report-002",
      reportType: "outstanding",
      parameters: { asOfDate: "2024-08-31", includeOverdue: true },
      generatedBy: "accountant",
      generatedAt: new Date("2024-09-01"),
      data: { totalOutstanding: 200000, overdueAmount: 50000 },
      format: "excel",
      filePath: "/reports/outstanding-aug-2024.xlsx",
      scheduledReport: false,
      emailSent: false
    }
  ]

  const reportTypes = [
    {
      id: "collection",
      name: "Fee Collection Report",
      description: "Summary of fee collections for a specific period",
      icon: DollarSign,
      parameters: ["dateRange", "grade", "section", "paymentMethod"]
    },
    {
      id: "outstanding",
      name: "Outstanding Fees Report",
      description: "List of students with pending fee payments",
      icon: AlertTriangle,
      parameters: ["asOfDate", "grade", "section", "includeOverdue"]
    },
    {
      id: "defaulters",
      name: "Fee Defaulters Report",
      description: "Students with overdue payments beyond grace period",
      icon: Users,
      parameters: ["asOfDate", "gracePeriod", "grade", "section"]
    },
    {
      id: "analysis",
      name: "Fee Analysis Report",
      description: "Detailed analysis of fee trends and patterns",
      icon: BarChart3,
      parameters: ["dateRange", "analysisType", "grade", "compareWith"]
    },
    {
      id: "reconciliation",
      name: "Payment Reconciliation",
      description: "Reconcile payments with bank deposits and records",
      icon: FileText,
      parameters: ["dateRange", "bankAccount", "includeUnmatched"]
    }
  ]

  const handleGenerateReport = async () => {
    if (!selectedReportType) return

    setLoading(true)
    
    // Simulate report generation
    setTimeout(() => {
      const newReport: FeeReport = {
        id: `report-${Date.now()}`,
        reportType: selectedReportType as any,
        parameters: {
          dateRange: dateRange.from && dateRange.to 
            ? `${dateRange.from.toLocaleDateString()} to ${dateRange.to.toLocaleDateString()}`
            : "all",
          ...filters
        },
        generatedBy: "current_user",
        generatedAt: new Date(),
        data: { status: "generated" },
        format: "pdf",
        scheduledReport: false,
        emailSent: false
      }
      
      setGeneratedReports([newReport, ...generatedReports])
      setLoading(false)
    }, 2000)
  }

  const getReportTypeIcon = (type: string) => {
    const reportType = reportTypes.find(rt => rt.id === type)
    if (!reportType) return FileText
    return reportType.icon
  }

  const getStatusBadge = (report: FeeReport) => {
    if (report.filePath) {
      return <Badge variant="secondary">GENERATED</Badge>
    }
    return <Badge variant="outline">PENDING</Badge>
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fee Reports</h1>
          <p className="text-muted-foreground">Generate and manage fee-related reports and analytics</p>
        </div>
        <PermissionWrapper permission={FeePermissions.GENERATE_FEE_REPORTS}>
          <Button onClick={handleGenerateReport} disabled={!selectedReportType || loading}>
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Generating...
              </>
            ) : (
              <>
                <FileText className="mr-2 h-4 w-4" />
                Generate Report
              </>
            )}
          </Button>
        </PermissionWrapper>
      </div>

      <Tabs defaultValue="generate" className="space-y-4">
        <TabsList>
          <TabsTrigger value="generate">Generate Reports</TabsTrigger>
          <TabsTrigger value="history">Report History</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          <TabsTrigger value="analytics">Quick Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="space-y-6">
          {/* Report Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Report Type</CardTitle>
              <CardDescription>Choose the type of report you want to generate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportTypes.map((reportType) => (
                  <Card 
                    key={reportType.id}
                    className={`cursor-pointer transition-colors ${
                      selectedReportType === reportType.id 
                        ? "border-primary bg-primary/5" 
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedReportType(reportType.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <reportType.icon className="h-6 w-6 text-primary mt-1" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{reportType.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {reportType.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Parameters */}
          {selectedReportType && (
            <Card>
              <CardHeader>
                <CardTitle>Report Parameters</CardTitle>
                <CardDescription>Configure the parameters for your report</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Date Range</Label>
                    <DatePickerWithRange
                      date={dateRange}
                      onDateChange={setDateRange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="grade-filter">Grade</Label>
                    <Select value={filters.grade} onValueChange={(value) => setFilters({...filters, grade: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Grades" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Grades</SelectItem>
                        <SelectItem value="1">Class 1</SelectItem>
                        <SelectItem value="2">Class 2</SelectItem>
                        <SelectItem value="10">Class 10</SelectItem>
                        <SelectItem value="11">Class 11</SelectItem>
                        <SelectItem value="12">Class 12</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="section-filter">Section</Label>
                    <Select value={filters.section} onValueChange={(value) => setFilters({...filters, section: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Sections" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Sections</SelectItem>
                        <SelectItem value="A">Section A</SelectItem>
                        <SelectItem value="B">Section B</SelectItem>
                        <SelectItem value="C">Section C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="payment-status">Payment Status</Label>
                    <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({...filters, paymentStatus: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Status</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="overdue">Overdue</SelectItem>
                        <SelectItem value="partial">Partial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedReportType === "collection" && (
                  <div>
                    <Label htmlFor="fee-category">Fee Category</Label>
                    <Select value={filters.feeCategory} onValueChange={(value) => setFilters({...filters, feeCategory: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Categories</SelectItem>
                        <SelectItem value="tuition">Tuition Fee</SelectItem>
                        <SelectItem value="transport">Transport Fee</SelectItem>
                        <SelectItem value="hostel">Hostel Fee</SelectItem>
                        <SelectItem value="exam">Exam Fee</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>View and download previously generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Type</TableHead>
                    <TableHead>Generated Date</TableHead>
                    <TableHead>Generated By</TableHead>
                    <TableHead>Parameters</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...generatedReports, ...mockReports].map((report) => {
                    const IconComponent = getReportTypeIcon(report.reportType)
                    return (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <IconComponent className="h-4 w-4" />
                            <span className="capitalize">{report.reportType.replace('_', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>{report.generatedAt.toLocaleDateString()}</TableCell>
                        <TableCell className="capitalize">{report.generatedBy}</TableCell>
                        <TableCell>
                          <div className="text-sm text-muted-foreground">
                            {Object.entries(report.parameters).map(([key, value]) => (
                              <div key={key}>{key}: {value}</div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{report.format.toUpperCase()}</Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(report)}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            {report.filePath && (
                              <PermissionWrapper permission={FeePermissions.VIEW_FEE_REPORTS}>
                                <Button size="sm" variant="outline">
                                  <Download className="mr-1 h-3 w-3" />
                                  Download
                                </Button>
                              </PermissionWrapper>
                            )}
                            <Button size="sm" variant="outline">
                              <Eye className="mr-1 h-3 w-3" />
                              View
                            </Button>
                            {!report.emailSent && (
                              <Button size="sm" variant="outline">
                                <Mail className="mr-1 h-3 w-3" />
                                Email
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Manage automated report generation schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No scheduled reports configured</p>
                <Button className="mt-4" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Quick Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Collection (This Month)</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(450000)}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="inline h-3 w-3 mr-1" />
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Outstanding Amount</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{formatCurrency(180000)}</div>
                <p className="text-xs text-muted-foreground">
                  150 students with pending payments
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{formatCurrency(45000)}</div>
                <p className="text-xs text-muted-foreground">
                  25 students with overdue payments
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
                <BarChart3 className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">85%</div>
                <p className="text-xs text-muted-foreground">
                  Of total assigned fees collected
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Report Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Generate commonly used reports instantly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <DollarSign className="h-6 w-6 mb-2" />
                  Today's Collection
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <AlertTriangle className="h-6 w-6 mb-2" />
                  Overdue Report
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Users className="h-6 w-6 mb-2" />
                  Defaulters List
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <BarChart3 className="h-6 w-6 mb-2" />
                  Monthly Summary
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
