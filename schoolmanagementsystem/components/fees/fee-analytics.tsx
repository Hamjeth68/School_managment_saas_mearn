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
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  AlertTriangle,
  Download,
  Filter,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon
} from "lucide-react"

export function FeeAnalytics() {
  const [dateRange, setDateRange] = useState("this_month")
  const [selectedClass, setSelectedClass] = useState("all")
  const [reportType, setReportType] = useState("overview")

  // Mock analytics data
  const overviewStats = {
    totalRevenue: 2450000,
    pendingAmount: 350000,
    overdueAmount: 125000,
    collectionRate: 87.5,
    totalStudents: 850,
    paidStudents: 743,
    pendingStudents: 107
  }

  const monthlyRevenue = [
    { month: "Apr", revenue: 380000, target: 400000 },
    { month: "May", revenue: 420000, target: 400000 },
    { month: "Jun", revenue: 395000, target: 400000 },
    { month: "Jul", revenue: 445000, target: 450000 },
    { month: "Aug", revenue: 410000, target: 450000 },
    { month: "Sep", revenue: 400000, target: 450000 }
  ]

  const feeDistribution = [
    { name: "Tuition Fee", value: 1500000, color: "#3b82f6" },
    { name: "Transport Fee", value: 450000, color: "#10b981" },
    { name: "Hostel Fee", value: 300000, color: "#f59e0b" },
    { name: "Library Fee", value: 100000, color: "#ef4444" },
    { name: "Lab Fee", value: 75000, color: "#8b5cf6" },
    { name: "Sports Fee", value: 25000, color: "#06b6d4" }
  ]

  const paymentMethods = [
    { method: "Online Payment", count: 456, amount: 1850000, percentage: 75.5 },
    { method: "Cash", count: 187, amount: 380000, percentage: 15.5 },
    { method: "Cheque", count: 89, amount: 180000, percentage: 7.3 },
    { method: "Bank Transfer", count: 43, amount: 40000, percentage: 1.7 }
  ]

  const classWiseCollection = [
    { class: "Class 1", total: 180000, collected: 165000, pending: 15000, rate: 91.7 },
    { class: "Class 2", total: 190000, collected: 175000, pending: 15000, rate: 92.1 },
    { class: "Class 3", total: 200000, collected: 180000, pending: 20000, rate: 90.0 },
    { class: "Class 4", total: 210000, collected: 185000, pending: 25000, rate: 88.1 },
    { class: "Class 5", total: 220000, collected: 195000, pending: 25000, rate: 88.6 },
    { class: "Class 6", total: 240000, collected: 210000, pending: 30000, rate: 87.5 },
    { class: "Class 7", total: 250000, collected: 215000, pending: 35000, rate: 86.0 },
    { class: "Class 8", total: 260000, collected: 220000, pending: 40000, rate: 84.6 },
    { class: "Class 9", total: 280000, collected: 235000, pending: 45000, rate: 83.9 },
    { class: "Class 10", total: 300000, collected: 250000, pending: 50000, rate: 83.3 }
  ]

  const outstandingFees = [
    { 
      studentId: "STU001", 
      studentName: "Rahul Sharma", 
      class: "10A", 
      totalOutstanding: 25000, 
      overdueAmount: 10000,
      lastPaymentDate: "2024-08-15",
      daysPending: 45
    },
    { 
      studentId: "STU002", 
      studentName: "Priya Patel", 
      class: "9B", 
      totalOutstanding: 18000, 
      overdueAmount: 8000,
      lastPaymentDate: "2024-07-20",
      daysPending: 71
    },
    { 
      studentId: "STU003", 
      studentName: "Amit Kumar", 
      class: "11C", 
      totalOutstanding: 32000, 
      overdueAmount: 15000,
      lastPaymentDate: "2024-06-30",
      daysPending: 91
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

  const getCollectionRateColor = (rate: number) => {
    if (rate >= 90) return "text-green-600"
    if (rate >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  const getOverdueColor = (days: number) => {
    if (days >= 90) return "text-red-600"
    if (days >= 60) return "text-orange-600"
    if (days >= 30) return "text-yellow-600"
    return "text-green-600"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fee Analytics & Reports</h1>
          <p className="text-muted-foreground">Comprehensive insights into fee collection and financial performance</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-4 gap-4">
            <div>
              <Label htmlFor="date-range">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="this_week">This Week</SelectItem>
                  <SelectItem value="this_month">This Month</SelectItem>
                  <SelectItem value="this_quarter">This Quarter</SelectItem>
                  <SelectItem value="this_year">This Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="class-filter">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  {Array.from({length: 12}, (_, i) => (
                    <SelectItem key={i+1} value={`class_${i+1}`}>Class {i+1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="report-type">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Overview</SelectItem>
                  <SelectItem value="collection">Collection Analysis</SelectItem>
                  <SelectItem value="outstanding">Outstanding Fees</SelectItem>
                  <SelectItem value="trends">Trends & Forecasting</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full">
                <BarChart3 className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={reportType} onValueChange={setReportType} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="collection">Collection Analysis</TabsTrigger>
          <TabsTrigger value="outstanding">Outstanding Fees</TabsTrigger>
          <TabsTrigger value="trends">Trends & Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold">{formatCurrency(overviewStats.totalRevenue)}</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+12.5% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Collection Rate</p>
                    <p className="text-2xl font-bold">{formatPercentage(overviewStats.collectionRate)}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+2.3% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Amount</p>
                    <p className="text-2xl font-bold">{formatCurrency(overviewStats.pendingAmount)}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-yellow-600" />
                </div>
                <div className="flex items-center mt-2">
                  <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                  <span className="text-sm text-red-600">-5.2% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Students</p>
                    <p className="text-2xl font-bold">{overviewStats.totalStudents}</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <div className="flex items-center mt-2">
                  <span className="text-sm text-muted-foreground">
                    {overviewStats.paidStudents} paid, {overviewStats.pendingStudents} pending
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Revenue Trend</CardTitle>
                <CardDescription>Revenue vs Target over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `₹${value/1000}K`} />
                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                    <Area type="monotone" dataKey="target" stackId="1" stroke="#e5e7eb" fill="#f3f4f6" />
                    <Area type="monotone" dataKey="revenue" stackId="2" stroke="#3b82f6" fill="#3b82f6" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fee Distribution</CardTitle>
                <CardDescription>Breakdown of fee collection by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={feeDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {feeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods Analysis</CardTitle>
              <CardDescription>Breakdown of payment methods used by students</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment Method</TableHead>
                    <TableHead>Transaction Count</TableHead>
                    <TableHead>Total Amount</TableHead>
                    <TableHead>Percentage</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentMethods.map((method) => (
                    <TableRow key={method.method}>
                      <TableCell className="font-medium">{method.method}</TableCell>
                      <TableCell>{method.count}</TableCell>
                      <TableCell>{formatCurrency(method.amount)}</TableCell>
                      <TableCell>{formatPercentage(method.percentage)}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                          <span className="text-sm text-green-600">+5.2%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="collection" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Class-wise Collection Analysis</CardTitle>
              <CardDescription>Fee collection performance across different classes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={classWiseCollection}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" />
                    <YAxis tickFormatter={(value) => `₹${value/1000}K`} />
                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                    <Bar dataKey="collected" fill="#10b981" name="Collected" />
                    <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                  </BarChart>
                </ResponsiveContainer>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class</TableHead>
                      <TableHead>Total Amount</TableHead>
                      <TableHead>Collected</TableHead>
                      <TableHead>Pending</TableHead>
                      <TableHead>Collection Rate</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classWiseCollection.map((item) => (
                      <TableRow key={item.class}>
                        <TableCell className="font-medium">{item.class}</TableCell>
                        <TableCell>{formatCurrency(item.total)}</TableCell>
                        <TableCell>{formatCurrency(item.collected)}</TableCell>
                        <TableCell>{formatCurrency(item.pending)}</TableCell>
                        <TableCell className={getCollectionRateColor(item.rate)}>
                          {formatPercentage(item.rate)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.rate >= 90 ? "default" : item.rate >= 80 ? "secondary" : "destructive"}>
                            {item.rate >= 90 ? "Excellent" : item.rate >= 80 ? "Good" : "Needs Attention"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="outstanding" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Outstanding Fees Report</CardTitle>
              <CardDescription>Students with pending and overdue fee payments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Total Outstanding</TableHead>
                    <TableHead>Overdue Amount</TableHead>
                    <TableHead>Last Payment</TableHead>
                    <TableHead>Days Pending</TableHead>
                    <TableHead>Priority</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {outstandingFees.map((student) => (
                    <TableRow key={student.studentId}>
                      <TableCell className="font-mono">{student.studentId}</TableCell>
                      <TableCell className="font-medium">{student.studentName}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{formatCurrency(student.totalOutstanding)}</TableCell>
                      <TableCell className="text-red-600">{formatCurrency(student.overdueAmount)}</TableCell>
                      <TableCell>{new Date(student.lastPaymentDate).toLocaleDateString()}</TableCell>
                      <TableCell className={getOverdueColor(student.daysPending)}>
                        {student.daysPending} days
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          student.daysPending >= 90 ? "destructive" : 
                          student.daysPending >= 60 ? "secondary" : 
                          "outline"
                        }>
                          {student.daysPending >= 90 ? "High" : student.daysPending >= 60 ? "Medium" : "Low"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Forecast</CardTitle>
                <CardDescription>Projected revenue for the next 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `₹${value/1000}K`} />
                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collection Efficiency</CardTitle>
                <CardDescription>Monthly collection rate trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                  <p>Collection efficiency trends will be displayed here</p>
                  <p className="text-sm mt-2">Based on historical payment patterns and seasonal variations</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
