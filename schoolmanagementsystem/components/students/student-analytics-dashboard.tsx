"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts"
import { 
  CalendarIcon, Download, Filter, TrendingUp, TrendingDown, 
  Users, GraduationCap, DollarSign, AlertTriangle, Eye, MoreHorizontal
} from "lucide-react"
import { format, subDays, subMonths } from "date-fns"
import { cn } from "@/lib/utils"
import { 
  useGetStudentAnalyticsQuery, 
  useGetAttendanceDataQuery,
  useGetPerformanceDataQuery,
  useGetFeeAnalyticsQuery,
  useExportStudentsMutation
} from "@/lib/api/student-api"
import { useAuthStore } from "@/lib/store/auth-store"
import { usePermissions } from "@/lib/auth/permissions"

interface DateRange {
  from: Date
  to: Date
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export function StudentAnalyticsDashboard() {
  const { user } = useAuthStore()
  const { hasPermission } = usePermissions(user?.role || 'student')
  const [dateRange, setDateRange] = useState<DateRange>({
    from: subMonths(new Date(), 3),
    to: new Date()
  })
  const [selectedGrade, setSelectedGrade] = useState<string>("all")
  const [selectedSection, setSelectedSection] = useState<string>("all")
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data for development
  const mockAnalyticsData = {
    totalStudents: 1250,
    activeStudents: 1180,
    newAdmissions: 85,
    graduatedStudents: 120,
    averageAttendance: 87.5,
    feeCollection: {
      total: 12500000,
      collected: 10800000,
      pending: 1200000,
      overdue: 500000
    },
    gradeDistribution: {
      "9th": 320,
      "10th": 315,
      "11th": 295,
      "12th": 320
    },
    performanceMetrics: {
      topPerformers: [],
      atRiskStudents: [],
      chronicAbsentees: []
    }
  }

  const mockAttendanceData = [
    { month: "Jan", attendance: 85, target: 95 },
    { month: "Feb", attendance: 88, target: 95 },
    { month: "Mar", attendance: 82, target: 95 },
    { month: "Apr", attendance: 90, target: 95 },
    { month: "May", attendance: 87, target: 95 },
    { month: "Jun", attendance: 89, target: 95 }
  ]

  const mockPerformanceData = [
    { subject: "Math", average: 78 },
    { subject: "Science", average: 82 },
    { subject: "English", average: 85 },
    { subject: "History", average: 79 },
    { subject: "Geography", average: 81 }
  ]

  const mockFeeData = [
    { month: "Jan", collected: 1800000, pending: 200000 },
    { month: "Feb", collected: 1750000, pending: 250000 },
    { month: "Mar", collected: 1900000, pending: 100000 },
    { month: "Apr", collected: 1850000, pending: 150000 },
    { month: "May", collected: 1950000, pending: 50000 },
    { month: "Jun", collected: 1800000, pending: 200000 }
  ]

  const analyticsData = mockAnalyticsData
  const analyticsLoading = false
  const attendanceData = mockAttendanceData
  const performanceData = mockPerformanceData
  const feeData = mockFeeData

  const mockFeeCollection = [
    { name: 'Collected', value: 75, amount: 750000 },
    { name: 'Pending', value: 20, amount: 200000 },
    { name: 'Overdue', value: 5, amount: 50000 },
  ]

  const handleExport = async (format: 'csv' | 'pdf' | 'excel') => {
    try {
      // Mock export functionality
      console.log(`Exporting analytics as ${format.toUpperCase()}`)
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert(`Analytics exported as ${format.toUpperCase()}`)
    } catch (error: any) {
      alert('Failed to export analytics')
    }
  }

  const kpiCards = [
    {
      title: "Total Students",
      value: analyticsData?.totalStudents || 1250,
      change: "+12",
      changeType: "increase" as const,
      icon: Users,
      description: "Active enrollments"
    },
    {
      title: "Average Attendance",
      value: `${analyticsData?.averageAttendance || 92}%`,
      change: "+2.1%",
      changeType: "increase" as const,
      icon: GraduationCap,
      description: "Last 30 days"
    },
    {
      title: "Fee Collection",
      value: `₹${(analyticsData?.feeCollection.collected || 750000).toLocaleString()}`,
      change: "+8.2%",
      changeType: "increase" as const,
      icon: DollarSign,
      description: "This month"
    },
    {
      title: "At-Risk Students",
      value: analyticsData?.performanceMetrics.atRiskStudents.length || 8,
      change: "-3",
      changeType: "decrease" as const,
      icon: AlertTriangle,
      description: "Requiring attention"
    }
  ]

  if (!hasPermission('analytics', 'read')) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">You don't have permission to view analytics.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Student Analytics</h1>
          <p className="text-muted-foreground">Comprehensive insights into student performance and engagement</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(dateRange.from, "LLL dd, y")} - {format(dateRange.to, "LLL dd, y")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange.from}
                selected={dateRange}
                onSelect={(range) => range && setDateRange(range as DateRange)}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>

          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Grade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Grades</SelectItem>
              <SelectItem value="1">Grade 1</SelectItem>
              <SelectItem value="2">Grade 2</SelectItem>
              <SelectItem value="3">Grade 3</SelectItem>
              <SelectItem value="4">Grade 4</SelectItem>
              <SelectItem value="5">Grade 5</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" onClick={() => handleExport('csv')}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <span className={cn(
                  "flex items-center",
                  kpi.changeType === "increase" ? "text-green-600" : "text-red-600"
                )}>
                  {kpi.changeType === "increase" ? (
                    <TrendingUp className="mr-1 h-3 w-3" />
                  ) : (
                    <TrendingDown className="mr-1 h-3 w-3" />
                  )}
                  {kpi.change}
                </span>
                <span className="ml-1">{kpi.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Dashboard */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Attendance Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Attendance Trend</CardTitle>
                <CardDescription>Monthly attendance vs target</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockAttendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="attendance" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="target" stroke="#82ca9d" strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Grade Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Grade Distribution</CardTitle>
                <CardDescription>Student enrollment by grade</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={Object.entries(analyticsData.gradeDistribution).map(([grade, count]) => ({
                        name: grade,
                        value: count
                      }))}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {Object.entries(analyticsData.gradeDistribution).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Fee Collection Status */}
            <Card>
              <CardHeader>
                <CardTitle>Fee Collection Status</CardTitle>
                <CardDescription>Current collection breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockFeeCollection}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {mockFeeCollection.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
                <CardDescription>Students with highest academic performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Sarah Johnson", grade: "Grade 5", score: 98, trend: "up" },
                    { name: "Michael Chen", grade: "Grade 4", score: 96, trend: "up" },
                    { name: "Emma Wilson", grade: "Grade 5", score: 95, trend: "stable" },
                    { name: "David Brown", grade: "Grade 3", score: 94, trend: "up" },
                    { name: "Lisa Garcia", grade: "Grade 4", score: 93, trend: "down" }
                  ].map((student, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.grade}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{student.score}%</Badge>
                        {student.trend === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {student.trend === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Daily Attendance Pattern</CardTitle>
                <CardDescription>Attendance trends over the selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={mockAttendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip />
                    <Area type="monotone" dataKey="attendance" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendance Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Excellent (95%+)</span>
                    <span>156 students</span>
                  </div>
                  <Progress value={69} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Good (85-94%)</span>
                    <span>52 students</span>
                  </div>
                  <Progress value={23} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Below Average (&lt;85%)</span>
                    <span>17 students</span>
                  </div>
                  <Progress value={8} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject-wise Performance</CardTitle>
                <CardDescription>Average scores across subjects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockPerformanceData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="subject" type="category" width={80} />
                    <Tooltip />
                    <Bar dataKey="average" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Distribution</CardTitle>
                <CardDescription>Grade distribution across all subjects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'A+', value: 25, color: '#00C49F' },
                        { name: 'A', value: 35, color: '#0088FE' },
                        { name: 'B+', value: 20, color: '#FFBB28' },
                        { name: 'B', value: 15, color: '#FF8042' },
                        { name: 'C+', value: 5, color: '#8884D8' }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {mockPerformanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fees" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Fee Collection Trend</CardTitle>
                <CardDescription>Monthly collection vs target</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={[
                    { month: 'Jan', collected: 850000, target: 900000 },
                    { month: 'Feb', collected: 920000, target: 900000 },
                    { month: 'Mar', collected: 780000, target: 900000 },
                    { month: 'Apr', collected: 950000, target: 900000 },
                    { month: 'May', collected: 890000, target: 900000 },
                    { month: 'Jun', collected: 970000, target: 900000 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                    <Area type="monotone" dataKey="collected" stackId="1" stroke="#8884d8" fill="#8884d8" />
                    <Area type="monotone" dataKey="target" stackId="2" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Paid in Full</span>
                    <span className="text-sm font-medium">168 students</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Partial Payment</span>
                    <span className="text-sm font-medium">45 students</span>
                  </div>
                  <Progress value={20} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Overdue</span>
                    <span className="text-sm font-medium">12 students</span>
                  </div>
                  <Progress value={5} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
                <CardDescription>AI-powered analytics and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900">Attendance Alert</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    17 students have attendance below 85%. Consider intervention programs.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900">Performance Improvement</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Mathematics scores improved by 8% this quarter. Great progress!
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-medium text-yellow-900">Fee Collection</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    12 students have overdue payments. Send reminder notifications.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Predictive Analytics</CardTitle>
                <CardDescription>Risk assessment and early warnings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">At-Risk Students</p>
                      <p className="text-sm text-muted-foreground">Low attendance + poor performance</p>
                    </div>
                    <Badge variant="destructive">8 students</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Potential Dropouts</p>
                      <p className="text-sm text-muted-foreground">Multiple risk factors</p>
                    </div>
                    <Badge variant="destructive">3 students</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">High Achievers</p>
                      <p className="text-sm text-muted-foreground">Consistent top performance</p>
                    </div>
                    <Badge variant="secondary">42 students</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
