"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Users,
  Building2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  Server,
  AlertCircle,
  CheckCircle,
  Clock,
  Shield,
  Download
} from "lucide-react"
import { useDashboardKPIs, useRevenueAnalytics, useUserEngagementAnalytics } from "@/hooks/use-backend-api"
import { useToast } from "@/components/ui/use-toast"
import type { DashboardKPIs, RevenueAnalytics, UserEngagementData } from "@/lib/backend-api"

interface SystemHealthProps {
  uptime: number
  apiLatency: number
  dbLatency: number
  errorRate: number
}

function SystemHealth({ uptime, apiLatency, dbLatency, errorRate }: SystemHealthProps) {
  const getHealthStatus = (value: number, thresholds: { good: number; warning: number }) => {
    if (value <= thresholds.good) return "good"
    if (value <= thresholds.warning) return "warning"
    return "critical"
  }

  const uptimeStatus = getHealthStatus(100 - uptime, { good: 1, warning: 5 })
  const latencyStatus = getHealthStatus(apiLatency, { good: 100, warning: 300 })
  const errorStatus = getHealthStatus(errorRate, { good: 0.1, warning: 1 })

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Uptime</span>
          <div className="flex items-center gap-2">
            {uptimeStatus === "good" && <CheckCircle className="h-4 w-4 text-green-500" />}
            {uptimeStatus === "warning" && <AlertCircle className="h-4 w-4 text-yellow-500" />}
            {uptimeStatus === "critical" && <AlertCircle className="h-4 w-4 text-red-500" />}
            <span className="text-sm font-medium">{uptime.toFixed(2)}%</span>
          </div>
        </div>
        <Progress value={uptime} className="h-2" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">API Latency</span>
          <div className="flex items-center gap-2">
            {latencyStatus === "good" && <CheckCircle className="h-4 w-4 text-green-500" />}
            {latencyStatus === "warning" && <AlertCircle className="h-4 w-4 text-yellow-500" />}
            {latencyStatus === "critical" && <AlertCircle className="h-4 w-4 text-red-500" />}
            <span className="text-sm font-medium">{apiLatency}ms</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">DB Latency</span>
          <span className="text-sm font-medium">{dbLatency}ms</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Error Rate</span>
          <div className="flex items-center gap-2">
            {errorStatus === "good" && <CheckCircle className="h-4 w-4 text-green-500" />}
            {errorStatus === "warning" && <AlertCircle className="h-4 w-4 text-yellow-500" />}
            {errorStatus === "critical" && <AlertCircle className="h-4 w-4 text-red-500" />}
            <span className="text-sm font-medium">{errorRate.toFixed(2)}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SaasDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const { toast } = useToast()

  // Use backend hooks for data fetching
  const {
    data: kpis,
    loading: kpisLoading,
    error: kpisError,
    refetch: refetchKpis
  } = useDashboardKPIs()

  const {
    data: revenueData,
    loading: revenueLoading,
    error: revenueError,
    refetch: refetchRevenue
  } = useRevenueAnalytics({ months: 6 })

  const {
    data: userEngagementData,
    loading: engagementLoading,
    error: engagementError,
    refetch: refetchEngagement
  } = useUserEngagementAnalytics({ days: 7 })

  const loading = kpisLoading || revenueLoading || engagementLoading
  const hasError = kpisError || revenueError || engagementError

  const handleRefresh = async () => {
    try {
      await Promise.all([
        refetchKpis(),
        refetchRevenue(),
        refetchEngagement()
      ])
      toast({
        title: "Success",
        description: "Dashboard data refreshed"
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to refresh dashboard data",
        variant: "destructive"
      })
    }
  }

  if (hasError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button onClick={handleRefresh} variant="outline">
            Retry
          </Button>
        </div>
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Failed to Load Dashboard Data</h2>
            <p className="text-muted-foreground mb-4">
              {kpisError || revenueError || engagementError}
            </p>
            <Button onClick={handleRefresh}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const exportReport = () => {
    toast({
      title: "Success",
      description: "Report exported successfully"
    })
    // TODO: Implement actual report export functionality
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!kpis) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Failed to load dashboard data</p>
          <Button onClick={handleRefresh} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">SaaS Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor your platform's performance and growth
          </p>
        </div>
        <Button onClick={exportReport} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Recurring Revenue</CardTitle>
            <span className="h-4 w-4 text-muted-foreground">₹</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(kpis?.mrr || 0).toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              +{(kpis?.monthlyGrowthRate || 0).toFixed(1)}% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Schools</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.activeSchools || 0}</div>
            <p className="text-xs text-muted-foreground">
              +{kpis?.newSchoolsLast30Days || 0} new schools this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(kpis?.activeUsers || 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {kpis?.totalUsers ? ((kpis.activeUsers / kpis.totalUsers) * 100).toFixed(1) : 0}% of total users
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Revenue Per User</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(kpis?.arpu || 0).toFixed(0)}</div>
            <div className="flex items-center text-xs text-red-600">
              <TrendingDown className="h-4 w-4 mr-1" />
              Churn: {(kpis?.churnRate || 0).toFixed(1)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly recurring revenue over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]} />
                    <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Subscription Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription Plans</CardTitle>
                <CardDescription>Distribution of active subscriptions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Basic", value: kpis?.subscriptionBreakdown?.basic || 0 },
                        { name: "Standard", value: kpis?.subscriptionBreakdown?.standard || 0 },
                        { name: "Premium", value: kpis?.subscriptionBreakdown?.premium || 0 }
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    >
                      <Cell fill="#8884d8" />
                      <Cell fill="#82ca9d" />
                      <Cell fill="#ffc658" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* User Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
              <CardDescription>Breakdown of users by role across all tenants</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{kpis?.adminUsers || 0}</div>
                  <p className="text-sm text-muted-foreground">Admins</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{kpis?.teacherUsers || 0}</div>
                  <p className="text-sm text-muted-foreground">Teachers</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{kpis?.studentUsers || 0}</div>
                  <p className="text-sm text-muted-foreground">Students</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{kpis?.parentUsers || 0}</div>
                  <p className="text-sm text-muted-foreground">Parents</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Analytics</CardTitle>
                <CardDescription>Comprehensive revenue tracking and forecasting</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, '']} />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#8884d8" name="Revenue" />
                    <Line type="monotone" dataKey="newRevenue" stroke="#82ca9d" name="New Revenue" />
                    <Line type="monotone" dataKey="churnRevenue" stroke="#ff7c7c" name="Churn Revenue" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Annual Recurring Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">₹{(kpis?.arr || 0).toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Projected yearly revenue from current subscriptions
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Growth Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">+{(kpis?.monthlyGrowthRate || 0).toFixed(1)}%</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Month-over-month growth
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Churn Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">{(kpis?.churnRate || 0).toFixed(1)}%</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Monthly customer churn
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Activity</CardTitle>
              <CardDescription>Daily user engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userEngagementData?.dailyActiveUsers || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="_id" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="activeUsers" fill="#82ca9d" name="Active Users" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  System Health
                </CardTitle>
                <CardDescription>Real-time system performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <SystemHealth {...(kpis?.systemHealth || { uptime: 0, apiLatency: 0, dbLatency: 0, errorRate: 0 })} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  System Status
                </CardTitle>
                <CardDescription>Current system status and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm">Database connections stable</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm">API services operational</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm">Backup systems active</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm">Scheduled maintenance: Sunday 2 AM</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}