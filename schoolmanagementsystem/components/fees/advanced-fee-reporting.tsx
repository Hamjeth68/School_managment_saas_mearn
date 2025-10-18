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
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { 
  BarChart3, 
  TrendingUp,
  TrendingDown,
  Download,
  Eye,
  RefreshCw,
  Settings,
  FileText,
  AlertTriangle,
  CheckCircle,
  Target,
  Brain,
  Lightbulb,
  Share2
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Cell, ComposedChart, Pie } from "recharts"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface KPIMetric {
  id: string
  name: string
  value: number
  target: number
  unit: string
  trend: "up" | "down" | "stable"
  change: number
  category: "revenue" | "collection" | "efficiency" | "satisfaction"
}

interface ReportTemplate {
  id: string
  name: string
  description: string
  category: "financial" | "operational" | "compliance" | "custom"
  frequency: "daily" | "weekly" | "monthly" | "quarterly"
  isActive: boolean
  lastGenerated: Date
  recipients: string[]
  format: "pdf" | "excel" | "csv"
}

interface AIInsight {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  category: "trend" | "anomaly" | "opportunity" | "risk"
  confidence: number
  recommendation: string
  impact: "positive" | "negative" | "neutral"
  timestamp: Date
}

interface ForecastScenario {
  id: string
  name: string
  probability: number
  revenue: number
  factors: string[]
  confidence: number
}

export function AdvancedFeeReporting() {
  const [isCreateReportOpen, setIsCreateReportOpen] = useState(false)
  const [selectedTimeRange, setSelectedTimeRange] = useState("6months")
  const [selectedMetric, setSelectedMetric] = useState("revenue")
  const [showAIInsights, setShowAIInsights] = useState(true)

  // Mock data
  const revenueData = [
    { month: "Jan", revenue: 450000, target: 500000, collection: 85 },
    { month: "Feb", revenue: 520000, target: 500000, collection: 92 },
    { month: "Mar", revenue: 480000, target: 500000, collection: 88 },
    { month: "Apr", revenue: 580000, target: 550000, collection: 95 },
    { month: "May", revenue: 620000, target: 550000, collection: 89 },
    { month: "Jun", revenue: 590000, target: 550000, collection: 91 },
  ]

  const feeTypeData = [
    { name: "Tuition", value: 65, amount: 3250000 },
    { name: "Transport", value: 15, amount: 750000 },
    { name: "Library", value: 8, amount: 400000 },
    { name: "Lab", value: 7, amount: 350000 },
    { name: "Sports", value: 5, amount: 250000 },
  ]

  const kpiMetrics: KPIMetric[] = [
    {
      id: "kpi_001",
      name: "Collection Rate",
      value: 89.5,
      target: 92,
      unit: "%",
      trend: "up",
      change: 2.3,
      category: "collection"
    },
    {
      id: "kpi_002",
      name: "Avg Collection Time",
      value: 12.5,
      target: 10,
      unit: "days",
      trend: "down",
      change: -1.2,
      category: "efficiency"
    },
    {
      id: "kpi_003",
      name: "Monthly Revenue",
      value: 5900000,
      target: 5500000,
      unit: "₹",
      trend: "up",
      change: 7.3,
      category: "revenue"
    },
    {
      id: "kpi_004",
      name: "Parent Satisfaction",
      value: 4.2,
      target: 4.5,
      unit: "/5",
      trend: "stable",
      change: 0.1,
      category: "satisfaction"
    }
  ]

  const reportTemplates: ReportTemplate[] = [
    {
      id: "rpt_001",
      name: "Monthly Revenue Report",
      description: "Comprehensive monthly financial analysis",
      category: "financial",
      frequency: "monthly",
      isActive: true,
      lastGenerated: new Date("2024-08-29T09:00:00"),
      recipients: ["principal@school.com", "accounts@school.com"],
      format: "pdf"
    },
    {
      id: "rpt_002",
      name: "Collection Efficiency Report",
      description: "Fee collection performance and trends",
      category: "operational",
      frequency: "weekly",
      isActive: true,
      lastGenerated: new Date("2024-08-26T10:30:00"),
      recipients: ["admin@school.com"],
      format: "excel"
    },
    {
      id: "rpt_003",
      name: "Compliance Audit Report",
      description: "Regulatory compliance and audit trail",
      category: "compliance",
      frequency: "quarterly",
      isActive: true,
      lastGenerated: new Date("2024-07-01T14:00:00"),
      recipients: ["auditor@school.com", "principal@school.com"],
      format: "pdf"
    },
    {
      id: "rpt_004",
      name: "Parent Payment Analytics",
      description: "Parent payment behavior and preferences",
      category: "custom",
      frequency: "monthly",
      isActive: false,
      lastGenerated: new Date("2024-08-01T11:15:00"),
      recipients: ["marketing@school.com"],
      format: "csv"
    }
  ]

  const aiInsights: AIInsight[] = [
    {
      id: "ai_001",
      title: "Online Payment Adoption Surge",
      description: "Online payment adoption increased by 23% this quarter, indicating strong digital transformation acceptance among parents.",
      priority: "medium",
      category: "opportunity",
      confidence: 87,
      recommendation: "Offer small discounts (2-3%) for online payments to accelerate adoption and reduce manual processing costs.",
      impact: "positive",
      timestamp: new Date("2024-08-29T08:30:00")
    },
    {
      id: "ai_002",
      title: "Class 5 Collection Anomaly",
      description: "Class 5 shows 15% lower collection rate compared to other classes, with no clear seasonal pattern.",
      priority: "high",
      category: "anomaly",
      confidence: 92,
      recommendation: "Implement targeted follow-up campaigns and investigate potential communication gaps with Class 5 parents.",
      impact: "negative",
      timestamp: new Date("2024-08-29T07:45:00")
    },
    {
      id: "ai_003",
      title: "Transport Fee Optimization",
      description: "Transport fee structure shows potential for route-based optimization that could increase efficiency by 12%.",
      priority: "medium",
      category: "opportunity",
      confidence: 78,
      recommendation: "Consider implementing dynamic transport fees based on route distance and demand patterns.",
      impact: "positive",
      timestamp: new Date("2024-08-28T16:20:00")
    },
    {
      id: "ai_004",
      title: "Late Payment Pattern Risk",
      description: "Increasing trend in late payments during exam periods suggests potential cash flow risks.",
      priority: "critical",
      category: "risk",
      confidence: 95,
      recommendation: "Implement exam period payment reminders and consider offering flexible payment schedules during high-stress periods.",
      impact: "negative",
      timestamp: new Date("2024-08-28T14:10:00")
    }
  ]

  const forecastScenarios: ForecastScenario[] = [
    {
      id: "forecast_001",
      name: "Optimistic",
      probability: 25,
      revenue: 7200000,
      factors: ["Increased enrollment", "Fee structure revision", "Improved collection efficiency"],
      confidence: 78
    },
    {
      id: "forecast_002",
      name: "Most Likely",
      probability: 50,
      revenue: 6800000,
      factors: ["Current trends continue", "Seasonal adjustments", "Normal collection rates"],
      confidence: 92
    },
    {
      id: "forecast_003",
      name: "Conservative",
      probability: 25,
      revenue: 6200000,
      factors: ["Economic downturn", "Increased competition", "Collection challenges"],
      confidence: 85
    }
  ]

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const getTrendIcon = (trend: string) => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-green-600" />
    if (trend === "down") return <TrendingDown className="h-4 w-4 text-red-600" />
    return <div className="h-4 w-4 bg-gray-400 rounded-full" />
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-red-600 bg-red-50 border-red-200"
      case "high": return "text-orange-600 bg-orange-50 border-orange-200"
      case "medium": return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low": return "text-blue-600 bg-blue-50 border-blue-200"
      default: return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getInsightIcon = (category: string) => {
    switch (category) {
      case "trend": return <TrendingUp className="h-4 w-4" />
      case "anomaly": return <AlertTriangle className="h-4 w-4" />
      case "opportunity": return <Lightbulb className="h-4 w-4" />
      case "risk": return <AlertTriangle className="h-4 w-4" />
      default: return <Brain className="h-4 w-4" />
    }
  }

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <BarChart3 className="mr-3 h-8 w-8 text-blue-600" />
            Advanced Fee Reporting & BI
          </h1>
          <p className="text-muted-foreground">Comprehensive analytics and business intelligence</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Dialog open={isCreateReportOpen} onOpenChange={setIsCreateReportOpen}>
            <DialogTrigger asChild>
              <Button>
                <FileText className="mr-2 h-4 w-4" />
                Create Report
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Custom Report</DialogTitle>
                <DialogDescription>Design a new report template</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Report Name</Label>
                  <Input placeholder="e.g., Weekly Collection Summary" />
                </div>
                <div>
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="financial">Financial</SelectItem>
                      <SelectItem value="operational">Operational</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateReportOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateReportOpen(false)}>
                  Create
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-4 gap-4">
        {kpiMetrics.map((kpi) => (
          <Card key={kpi.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{kpi.name}</p>
                  <p className="text-2xl font-bold">
                    {kpi.unit === "₹" ? formatCurrency(kpi.value) : `${kpi.value}${kpi.unit}`}
                  </p>
                </div>
                {getTrendIcon(kpi.trend)}
              </div>
              <div className="mt-2">
                <Progress value={(kpi.value / kpi.target) * 100} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Target: {kpi.unit === "₹" ? formatCurrency(kpi.target) : `${kpi.target}${kpi.unit}`}</span>
                  <span className={kpi.change > 0 ? "text-green-600" : "text-red-600"}>
                    {kpi.change > 0 ? "+" : ""}{kpi.change}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="analytics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend Analysis</CardTitle>
                <CardDescription>Monthly revenue vs targets</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="revenue" fill="#8884d8" />
                    <Bar yAxisId="left" dataKey="target" fill="#82ca9d" />
                    <Line yAxisId="right" type="monotone" dataKey="collection" stroke="#ff7300" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fee Type Distribution</CardTitle>
                <CardDescription>Revenue by categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={feeTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {feeTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
              <CardDescription>Key metrics and indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>Current</TableHead>
                    <TableHead>Previous</TableHead>
                    <TableHead>Change</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Total Revenue</TableCell>
                    <TableCell>{formatCurrency(5900000)}</TableCell>
                    <TableCell>{formatCurrency(5500000)}</TableCell>
                    <TableCell className="text-green-600">+7.3%</TableCell>
                    <TableCell>{formatCurrency(5500000)}</TableCell>
                    <TableCell><Badge variant="default">Above Target</Badge></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Collection Rate</TableCell>
                    <TableCell>89.5%</TableCell>
                    <TableCell>87.2%</TableCell>
                    <TableCell className="text-green-600">+2.3%</TableCell>
                    <TableCell>92%</TableCell>
                    <TableCell><Badge variant="secondary">Below Target</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Switch 
                checked={showAIInsights} 
                onCheckedChange={setShowAIInsights}
              />
              <Label>Show AI Insights</Label>
            </div>
            <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="mr-2 h-5 w-5" />
                AI-Powered Insights
              </CardTitle>
              <CardDescription>Intelligent analysis and recommendations based on data patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiInsights.map((insight) => (
                  <div key={insight.id} className={`p-4 border rounded-lg ${getPriorityColor(insight.priority)}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getInsightIcon(insight.category)}
                        <h4 className="font-medium">{insight.title}</h4>
                        <Badge 
                          variant={insight.priority === 'critical' ? 'destructive' : 
                                  insight.priority === 'high' ? 'destructive' : 
                                  insight.priority === 'medium' ? 'secondary' : 'outline'}
                        >
                          {insight.priority.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{insight.confidence}% confidence</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatTimestamp(insight.timestamp)}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {insight.description}
                    </p>
                    
                    <div className="p-3 rounded border-l-4 border-current">
                      <div className="flex items-center mb-1">
                        <Lightbulb className="h-4 w-4 mr-2" />
                        <span className="font-medium">AI Recommendation</span>
                      </div>
                      <p className="text-sm">
                        {insight.recommendation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Predictive Analytics</CardTitle>
              <CardDescription>AI-driven predictions and trend analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Risk Indicators</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <span className="text-sm">Payment Default Risk</span>
                      </div>
                      <Badge variant="destructive">High</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-2">
                        <TrendingDown className="h-4 w-4 text-orange-600" />
                        <span className="text-sm">Collection Efficiency</span>
                      </div>
                      <Badge variant="secondary">Medium</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Revenue Stability</span>
                      </div>
                      <Badge variant="default">Low</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Opportunity Areas</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-2">
                        <Lightbulb className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">Digital Payment Growth</span>
                      </div>
                      <Badge variant="default">+23%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Early Payment Incentives</span>
                      </div>
                      <Badge variant="default">+15%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-2">
                        <Target className="h-4 w-4 text-purple-600" />
                        <span className="text-sm">Fee Structure Optimization</span>
                      </div>
                      <Badge variant="default">+8%</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Automated report generation and scheduling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportTemplates.map((template) => (
                  <div key={template.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-4 w-4" />
                        <div>
                          <h4 className="font-medium">{template.name}</h4>
                          <p className="text-sm text-muted-foreground">{template.description}</p>
                        </div>
                        <Badge variant="outline">{template.category}</Badge>
                        <Badge variant={template.isActive ? "default" : "secondary"}>
                          {template.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch checked={template.isActive} />
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings className="h-3 w-3" />
                        </Button>
                        <Button size="sm">
                          <RefreshCw className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Frequency:</span>
                        <div className="text-muted-foreground capitalize">
                          {template.frequency}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Format:</span>
                        <div className="text-muted-foreground uppercase">
                          {template.format}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Recipients:</span>
                        <div className="text-muted-foreground">
                          {template.recipients.length} users
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Last Generated:</span>
                        <div className="text-muted-foreground">
                          {formatTimestamp(template.lastGenerated)}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>
                        <div className={template.isActive ? "text-green-600" : "text-gray-600"}>
                          {template.isActive ? "Scheduled" : "Paused"}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Custom Report Builder</CardTitle>
              <CardDescription>Create ad-hoc reports with custom parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Data Source</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select data source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payments">Payment Records</SelectItem>
                      <SelectItem value="students">Student Data</SelectItem>
                      <SelectItem value="fees">Fee Structures</SelectItem>
                      <SelectItem value="collections">Collections</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Time Period</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="current_month">Current Month</SelectItem>
                      <SelectItem value="last_month">Last Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Output Format</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                      <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                      <SelectItem value="csv">CSV Data</SelectItem>
                      <SelectItem value="dashboard">Live Dashboard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full mt-4">
                <FileText className="mr-2 h-4 w-4" />
                Generate Custom Report
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 h-5 w-5" />
                Revenue Forecasting
              </CardTitle>
              <CardDescription>AI-powered predictions with scenario analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {forecastScenarios.map((scenario) => {
                  const colors = {
                    "Optimistic": { bg: "bg-green-50", text: "text-green-600", border: "border-green-200" },
                    "Most Likely": { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
                    "Conservative": { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200" }
                  }[scenario.name] || { bg: "bg-gray-50", text: "text-gray-600", border: "border-gray-200" }
                  
                  return (
                    <div key={scenario.id} className={`p-4 rounded border ${colors.bg} ${colors.border}`}>
                      <div className="text-center mb-4">
                        <div className={`text-2xl font-bold ${colors.text}`}>
                          {formatCurrency(scenario.revenue)}
                        </div>
                        <div className={`text-sm ${colors.text}`}>{scenario.name}</div>
                        <Progress value={scenario.confidence} className="mt-2" />
                        <div className="text-xs text-muted-foreground mt-1">
                          {scenario.confidence}% confidence
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-xs font-medium">Key Factors:</div>
                        {scenario.factors.map((factor, index) => (
                          <div key={index} className="text-xs text-muted-foreground flex items-center">
                            <div className="w-1 h-1 bg-current rounded-full mr-2" />
                            {factor}
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-3 text-center">
                        <Badge variant="outline">{scenario.probability}% probability</Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Forecast Accuracy</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Last Month</span>
                        <Badge variant="default">94% accurate</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Last Quarter</span>
                        <Badge variant="default">89% accurate</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Last Year</span>
                        <Badge variant="secondary">87% accurate</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Model Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Data Quality</span>
                        <Progress value={92} className="w-20" />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Model Confidence</span>
                        <Progress value={88} className="w-20" />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Prediction Stability</span>
                        <Progress value={95} className="w-20" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
