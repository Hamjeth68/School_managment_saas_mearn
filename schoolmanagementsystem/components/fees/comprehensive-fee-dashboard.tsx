"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  CreditCard,
  Receipt,
  Settings,
  Plus,
  Search,
  Download,
  Filter,
  Bell,
  Calendar,
  BarChart3,
  PieChart,
  FileText,
  Wallet
} from "lucide-react"
import { FeeTemplateManager } from "./fee-template-manager"
import { PaymentProcessor } from "./payment-processor"
import { FeeAnalytics } from "./fee-analytics"
import { FeeAdjustments } from "./fee-adjustments"
import { FeeReports } from "./fee-reports"
import { IntelligentFeeForecasting } from "./intelligent-fee-forecasting"
import { AutomatedCommunicationCenter } from "./automated-communication-center"
import { FeeAuditCompliance } from "./fee-audit-compliance"
import { FeeIntegrationHub } from "./fee-integration-hub"
import { AdvancedFeeReporting } from "./advanced-fee-reporting"
import { AdvancedFeeCollection } from "./advanced-fee-collection"
import { FeeMobileInterface } from "./fee-mobile-interface"

interface ComprehensiveFeDashboardProps {
  defaultTab?: string
}

export function ComprehensiveFeDashboard({ defaultTab = "overview" }: ComprehensiveFeDashboardProps) {
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [showQuickActions, setShowQuickActions] = useState(false)

  // Mock dashboard data
  const dashboardStats = {
    totalRevenue: 2450000,
    monthlyTarget: 2800000,
    pendingAmount: 350000,
    overdueAmount: 125000,
    collectionRate: 87.5,
    totalStudents: 850,
    paidStudents: 743,
    pendingStudents: 107,
    activeTemplates: 12,
    todaysPayments: 45,
    todaysRevenue: 185000
  }

  const recentPayments = [
    {
      id: "PAY001",
      studentName: "Rahul Sharma",
      class: "10A",
      amount: 15000,
      method: "Online",
      status: "completed",
      time: "2 hours ago"
    },
    {
      id: "PAY002", 
      studentName: "Priya Patel",
      class: "9B",
      amount: 8500,
      method: "Cash",
      status: "completed",
      time: "3 hours ago"
    },
    {
      id: "PAY003",
      studentName: "Amit Kumar", 
      class: "11C",
      amount: 12000,
      method: "Cheque",
      status: "pending",
      time: "5 hours ago"
    }
  ]

  const pendingActions = [
    {
      type: "overdue_reminder",
      title: "Send Overdue Reminders",
      description: "23 students have overdue payments",
      priority: "high",
      count: 23
    },
    {
      type: "fee_generation",
      title: "Generate Monthly Fees",
      description: "Generate fees for November 2024",
      priority: "medium",
      count: 850
    },
    {
      type: "reconciliation",
      title: "Bank Reconciliation",
      description: "Reconcile payments from last week",
      priority: "medium",
      count: 156
    }
  ]

  const upcomingDueDates = [
    {
      feeType: "Tuition Fee - Q2",
      dueDate: "2024-11-30",
      studentsAffected: 425,
      expectedAmount: 850000
    },
    {
      feeType: "Transport Fee - Nov",
      dueDate: "2024-11-15",
      studentsAffected: 320,
      expectedAmount: 160000
    },
    {
      feeType: "Hostel Fee - Q2",
      dueDate: "2024-12-15",
      studentsAffected: 180,
      expectedAmount: 540000
    }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      completed: "default",
      pending: "secondary",
      failed: "destructive"
    }
    
    return (
      <Badge variant={variants[status] || "outline"}>
        {status.toUpperCase()}
      </Badge>
    )
  }

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: "text-red-600",
      medium: "text-yellow-600", 
      low: "text-green-600"
    }
    return colors[priority] || "text-gray-600"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fee Management Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive fee collection and financial management system</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </Button>
          <Button variant="outline" onClick={() => setShowQuickActions(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Quick Actions
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-12">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="collection">Collection</TabsTrigger>
          <TabsTrigger value="audit">Audit</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
          <TabsTrigger value="advanced">Advanced BI</TabsTrigger>
          <TabsTrigger value="mobile">Mobile App</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold">{formatCurrency(dashboardStats.totalRevenue)}</p>
                    <p className="text-xs text-muted-foreground">
                      Target: {formatCurrency(dashboardStats.monthlyTarget)}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${(dashboardStats.totalRevenue / dashboardStats.monthlyTarget) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Collection Rate</p>
                    <p className="text-2xl font-bold">{formatPercentage(dashboardStats.collectionRate)}</p>
                    <p className="text-xs text-green-600">+2.3% from last month</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Amount</p>
                    <p className="text-2xl font-bold">{formatCurrency(dashboardStats.pendingAmount)}</p>
                    <p className="text-xs text-red-600">
                      Overdue: {formatCurrency(dashboardStats.overdueAmount)}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Students</p>
                    <p className="text-2xl font-bold">{dashboardStats.totalStudents}</p>
                    <p className="text-xs text-muted-foreground">
                      {dashboardStats.paidStudents} paid • {dashboardStats.pendingStudents} pending
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Today's Summary */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Today's Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold">{dashboardStats.todaysPayments}</p>
                    <p className="text-sm text-muted-foreground">transactions</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold">{formatCurrency(dashboardStats.todaysRevenue)}</p>
                    <p className="text-sm text-green-600">+15% from yesterday</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Pending Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingActions.slice(0, 3).map((action, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{action.title}</p>
                        <p className="text-xs text-muted-foreground">{action.description}</p>
                      </div>
                      <Badge variant="outline" className={getPriorityColor(action.priority)}>
                        {action.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Due Dates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingDueDates.slice(0, 3).map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{item.feeType}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(item.dueDate).toLocaleDateString()} • {item.studentsAffected} students
                        </p>
                      </div>
                      <p className="text-sm font-semibold">{formatCurrency(item.expectedAmount)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Payments</CardTitle>
              <CardDescription>Latest payment transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment ID</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.studentName}</TableCell>
                      <TableCell>{payment.class}</TableCell>
                      <TableCell>{formatCurrency(payment.amount)}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      <TableCell className="text-muted-foreground">{payment.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <PaymentProcessor />
        </TabsContent>

        <TabsContent value="templates">
          <FeeTemplateManager />
        </TabsContent>

        <TabsContent value="analytics">
          <FeeAnalytics />
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fee Reports</CardTitle>
              <CardDescription>Generate and download various fee-related reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="pt-6 text-center">
                    <Receipt className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                    <h3 className="font-semibold mb-2">Collection Report</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Detailed fee collection analysis
                    </p>
                    <Button size="sm" className="w-full">Generate</Button>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="pt-6 text-center">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-yellow-600" />
                    <h3 className="font-semibold mb-2">Outstanding Report</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Students with pending payments
                    </p>
                    <Button size="sm" className="w-full">Generate</Button>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="pt-6 text-center">
                    <BarChart3 className="h-12 w-12 mx-auto mb-4 text-green-600" />
                    <h3 className="font-semibold mb-2">Financial Summary</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Monthly financial overview
                    </p>
                    <Button size="sm" className="w-full">Generate</Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fee Management Settings</CardTitle>
              <CardDescription>Configure fee collection and payment settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">Payment Settings</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="late-fee-rate">Late Fee Rate (%)</Label>
                      <Input id="late-fee-rate" type="number" defaultValue="2" />
                    </div>
                    <div>
                      <Label htmlFor="grace-period">Grace Period (days)</Label>
                      <Input id="grace-period" type="number" defaultValue="7" />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Notification Settings</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Send payment reminders</Label>
                      <input type="checkbox" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Auto-generate late fees</Label>
                      <input type="checkbox" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Email payment receipts</Label>
                      <input type="checkbox" defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Save Settings</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting">
          <IntelligentFeeForecasting />
        </TabsContent>

        <TabsContent value="communication">
          <AutomatedCommunicationCenter />
        </TabsContent>

        <TabsContent value="audit">
          <FeeAuditCompliance />
        </TabsContent>

        <TabsContent value="integration">
          <FeeIntegrationHub />
        </TabsContent>

        <TabsContent value="collection">
          <AdvancedFeeCollection />
        </TabsContent>

        <TabsContent value="advanced">
          <AdvancedFeeReporting />
        </TabsContent>

        <TabsContent value="mobile">
          <FeeMobileInterface />
        </TabsContent>
      </Tabs>

      {/* Quick Actions Dialog */}
      <Dialog open={showQuickActions} onOpenChange={setShowQuickActions}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Quick Actions</DialogTitle>
            <DialogDescription>Perform common fee management tasks</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <Button className="h-20 flex-col">
              <CreditCard className="h-6 w-6 mb-2" />
              Process Payment
            </Button>
            <Button className="h-20 flex-col" variant="outline">
              <Receipt className="h-6 w-6 mb-2" />
              Generate Receipt
            </Button>
            <Button className="h-20 flex-col" variant="outline">
              <Bell className="h-6 w-6 mb-2" />
              Send Reminders
            </Button>
            <Button className="h-20 flex-col" variant="outline">
              <Download className="h-6 w-6 mb-2" />
              Export Data
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
