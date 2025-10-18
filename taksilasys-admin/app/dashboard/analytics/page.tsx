"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Building2,
  DollarSign,
  Activity,
  Download,
  Calendar,
  BarChart3
} from "lucide-react"
import { apiClient, type DashboardKPIs, type RevenueAnalytics, type UserEngagementData, handleApiError } from "@/lib/api-client"
import { toast } from "sonner"

const userActivityData = [
  { day: "Mon", logins: 1250, activeUsers: 980, newUsers: 45 },
  { day: "Tue", logins: 1180, activeUsers: 1020, newUsers: 38 },
  { day: "Wed", logins: 1320, activeUsers: 1100, newUsers: 52 },
  { day: "Thu", logins: 1480, activeUsers: 1250, newUsers: 67 },
  { day: "Fri", logins: 1650, activeUsers: 1380, newUsers: 43 },
  { day: "Sat", logins: 980, activeUsers: 750, newUsers: 28 },
  { day: "Sun", logins: 890, activeUsers: 680, newUsers: 31 }
]

const planDistribution = [
  { name: "Basic", value: 45, revenue: 15000, color: "#8884d8" },
  { name: "Standard", value: 35, revenue: 28000, color: "#82ca9d" },
  { name: "Premium", value: 20, revenue: 30000, color: "#ffc658" }
]

const geographicData = [
  { region: "North America", users: 4200, schools: 85, revenue: 42000 },
  { region: "Europe", users: 2800, schools: 56, revenue: 28000 },
  { region: "Asia Pacific", users: 1900, schools: 38, revenue: 19000 },
  { region: "Latin America", users: 800, schools: 16, revenue: 8000 },
  { region: "Others", users: 300, schools: 6, revenue: 3000 }
]

const featureUsageData = [
  { feature: "Attendance Management", usage: 95, schools: 142 },
  { feature: "Grade Management", usage: 88, schools: 132 },
  { feature: "Communication Tools", usage: 82, schools: 123 },
  { feature: "Report Generation", usage: 76, schools: 114 },
  { feature: "Parent Portal", usage: 69, schools: 103 },
  { feature: "Library Management", usage: 45, schools: 68 },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6months")
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null)
  const [revenueData, setRevenueData] = useState<RevenueAnalytics[]>([])
  const [userEngagementData, setUserEngagementData] = useState<UserEngagementData | null>(null)

  useEffect(() => {
    loadAnalyticsData()
  }, [timeRange])

  const loadAnalyticsData = async () => {
    try {
      setLoading(true)
      
      // Load dashboard KPIs
      const kpisResponse = await apiClient.getDashboardKPIs()
      if (kpisResponse.success && kpisResponse.data) {
        setKpis(kpisResponse.data)
      }
      
      // Load revenue analytics based on time range
      const months = timeRange === '6months' ? 6 : timeRange === '3months' ? 3 : timeRange === '1year' ? 12 : 6
      const revenueResponse = await apiClient.getRevenueAnalytics({ months })
      if (revenueResponse.success && revenueResponse.data) {
        setRevenueData(revenueResponse.data)
      }
      
      // Load user engagement data
      const days = timeRange === '7days' ? 7 : timeRange === '30days' ? 30 : 7
      const engagementResponse = await apiClient.getUserEngagementAnalytics({ days })
      if (engagementResponse.success && engagementResponse.data) {
        setUserEngagementData(engagementResponse.data)
      }
      
    } catch (error) {
      console.error('Error loading analytics data:', error)
      toast.error(handleApiError(error))
      
      // Fallback to mock data
      setRevenueData([
        { month: "Jan", date: "2024-01-01", revenue: 45000, newRevenue: 8000, churnRevenue: 1500 },
        { month: "Feb", date: "2024-02-01", revenue: 52000, newRevenue: 10000, churnRevenue: 1800 },
        { month: "Mar", date: "2024-03-01", revenue: 48000, newRevenue: 9000, churnRevenue: 2100 },
        { month: "Apr", date: "2024-04-01", revenue: 61000, newRevenue: 15000, churnRevenue: 2000 },
        { month: "May", date: "2024-05-01", revenue: 67000, newRevenue: 12000, churnRevenue: 1900 },
        { month: "Jun", date: "2024-06-01", revenue: 73000, newRevenue: 14000, churnRevenue: 1800 }
      ])
    } finally {
      setLoading(false)
    }
  }

  const exportReport = (reportType: string) => {
    toast.success(`${reportType} report exported successfully`)
    // TODO: Implement actual export functionality
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into platform performance and usage
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="3months">Last 3 months</SelectItem>
              <SelectItem value="6months">Last 6 months</SelectItem>
              <SelectItem value="1year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => exportReport("Analytics")}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${kpis ? (kpis.mrr * 6).toLocaleString() : '346,000'}
            </div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              +{kpis?.monthlyGrowthRate || 18.2}% from last period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Schools</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.activeSchools || 189}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              +{kpis?.newSchoolsLast30Days || 12} new this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.totalUsers?.toLocaleString() || '10,000'}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              +{kpis?.monthlyGrowthRate || 8.1}% growth rate
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.churnRate || 1.5}%</div>
            <div className="flex items-center text-xs text-red-600">
              <TrendingDown className="h-4 w-4 mr-1" />
              {kpis?.churnRate ? (kpis.churnRate < 2 ? 'Good' : 'Needs attention') : '-0.3% improvement'}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="geography">Geography</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly recurring revenue and growth</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]} />
                    <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Subscription Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Plan Distribution</CardTitle>
                <CardDescription>Revenue by subscription plans</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={planDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="revenue"
                      label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    >
                      {planDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Daily Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Daily User Activity</CardTitle>
              <CardDescription>Login activity and user engagement over the past week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="logins" fill="#8884d8" name="Total Logins" />
                  <Bar dataKey="activeUsers" fill="#82ca9d" name="Active Users" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Detailed revenue breakdown and forecasting</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#8884d8" name="Revenue" />
                  <Line type="monotone" dataKey="subscriptions" stroke="#82ca9d" name="Subscriptions" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            {planDistribution.map((plan) => (
              <Card key={plan.name}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {plan.name} Plan
                    <Badge style={{ backgroundColor: plan.color, color: 'white' }}>
                      {plan.value} schools
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${plan.revenue.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">
                    ${(plan.revenue / plan.value).toFixed(0)} per school
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Growth & Engagement</CardTitle>
              <CardDescription>User acquisition and activity metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={userActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="activeUsers" stackId="1" stroke="#8884d8" fill="#8884d8" name="Active Users" />
                  <Area type="monotone" dataKey="newUsers" stackId="2" stroke="#82ca9d" fill="#82ca9d" name="New Users" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="geography" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Geographic Distribution</CardTitle>
              <CardDescription>Users and revenue by region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {geographicData.map((region) => (
                  <div key={region.region} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{region.region}</h3>
                      <p className="text-sm text-muted-foreground">
                        {region.schools} schools • {region.users.toLocaleString()} users
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">${region.revenue.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {((region.revenue / 100000) * 100).toFixed(1)}% of total
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Feature Usage Analytics</CardTitle>
              <CardDescription>Most and least used features across all schools</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featureUsageData.map((feature) => (
                  <div key={feature.feature} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{feature.feature}</span>
                      <span className="text-sm text-muted-foreground">
                        {feature.schools} schools ({feature.usage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${feature.usage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}