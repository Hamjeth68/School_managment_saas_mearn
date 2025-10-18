"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown, 
  Brain, 
  Target, 
  AlertTriangle,
  DollarSign,
  Calendar,
  Users,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  Download,
  RefreshCw,
  Settings
} from "lucide-react"

interface ForecastData {
  period: string
  projected: number
  actual?: number
  confidence: number
  factors: string[]
}

interface BudgetScenario {
  id: string
  name: string
  description: string
  projectedRevenue: number
  projectedExpenses: number
  netIncome: number
  probability: number
  riskLevel: "low" | "medium" | "high"
}

export function IntelligentFeeForecasting() {
  const [selectedPeriod, setSelectedPeriod] = useState("next_quarter")
  const [forecastModel, setForecastModel] = useState("ml_enhanced")
  const [loading, setLoading] = useState(false)

  // Mock AI-generated forecast data
  const forecastData: ForecastData[] = [
    { period: "Oct 2024", projected: 450000, actual: 425000, confidence: 92, factors: ["Historical trends", "Enrollment growth"] },
    { period: "Nov 2024", projected: 480000, confidence: 89, factors: ["Seasonal patterns", "Fee structure changes"] },
    { period: "Dec 2024", projected: 520000, confidence: 85, factors: ["Year-end payments", "Bonus collections"] },
    { period: "Jan 2025", projected: 380000, confidence: 78, factors: ["Post-holiday dip", "New admissions"] },
    { period: "Feb 2025", projected: 420000, confidence: 75, factors: ["Stabilization", "Mid-year adjustments"] },
    { period: "Mar 2025", projected: 460000, confidence: 72, factors: ["Quarter-end push", "Annual fee cycle"] }
  ]

  const budgetScenarios: BudgetScenario[] = [
    {
      id: "optimistic",
      name: "Optimistic Scenario",
      description: "15% enrollment growth, minimal defaults",
      projectedRevenue: 5800000,
      projectedExpenses: 4200000,
      netIncome: 1600000,
      probability: 25,
      riskLevel: "low"
    },
    {
      id: "realistic",
      name: "Most Likely Scenario", 
      description: "8% enrollment growth, normal collection rate",
      projectedRevenue: 5200000,
      projectedExpenses: 4000000,
      netIncome: 1200000,
      probability: 60,
      riskLevel: "medium"
    },
    {
      id: "pessimistic",
      name: "Conservative Scenario",
      description: "2% enrollment growth, higher defaults",
      projectedRevenue: 4600000,
      projectedExpenses: 3900000,
      netIncome: 700000,
      probability: 15,
      riskLevel: "high"
    }
  ]

  const kpiMetrics = {
    collectionEfficiency: 87.5,
    forecastAccuracy: 94.2,
    budgetVariance: -2.1,
    cashFlowHealth: 92.8,
    riskScore: 23.4
  }

  const aiInsights = [
    {
      type: "opportunity",
      title: "Early Payment Incentive Impact",
      description: "Implementing 3% early payment discount could increase Q1 collections by ₹180,000",
      confidence: 89,
      impact: "high"
    },
    {
      type: "risk",
      title: "Seasonal Collection Dip",
      description: "Historical data shows 15% collection drop in January. Recommend proactive measures.",
      confidence: 94,
      impact: "medium"
    },
    {
      type: "trend",
      title: "Digital Payment Adoption",
      description: "Online payments increased 45% YoY. Consider reducing cash handling infrastructure.",
      confidence: 96,
      impact: "medium"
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

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600"
    if (confidence >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  const getRiskBadge = (risk: string) => {
    const variants: Record<string, any> = {
      low: "default",
      medium: "secondary", 
      high: "destructive"
    }
    return <Badge variant={variants[risk]}>{risk.toUpperCase()}</Badge>
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "opportunity": return <TrendingUp className="h-4 w-4 text-green-600" />
      case "risk": return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "trend": return <BarChart3 className="h-4 w-4 text-blue-600" />
      default: return <Brain className="h-4 w-4" />
    }
  }

  const runForecast = async () => {
    setLoading(true)
    // Simulate AI processing
    setTimeout(() => {
      setLoading(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Brain className="mr-3 h-8 w-8 text-purple-600" />
            Intelligent Fee Forecasting
          </h1>
          <p className="text-muted-foreground">AI-powered financial planning and revenue optimization</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Model Settings
          </Button>
          <Button onClick={runForecast} disabled={loading}>
            {loading ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Zap className="mr-2 h-4 w-4" />
                Run Forecast
              </>
            )}
          </Button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Collection Efficiency</p>
                <p className="text-2xl font-bold">{kpiMetrics.collectionEfficiency}%</p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <Progress value={kpiMetrics.collectionEfficiency} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Forecast Accuracy</p>
                <p className="text-2xl font-bold text-green-600">{kpiMetrics.forecastAccuracy}%</p>
              </div>
              <Brain className="h-8 w-8 text-purple-600" />
            </div>
            <Progress value={kpiMetrics.forecastAccuracy} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Budget Variance</p>
                <p className="text-2xl font-bold text-green-600">{kpiMetrics.budgetVariance}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">Under budget</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cash Flow Health</p>
                <p className="text-2xl font-bold">{kpiMetrics.cashFlowHealth}%</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <Progress value={kpiMetrics.cashFlowHealth} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Risk Score</p>
                <p className="text-2xl font-bold text-green-600">{kpiMetrics.riskScore}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">Low Risk</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="forecast" className="space-y-4">
        <TabsList>
          <TabsTrigger value="forecast">Revenue Forecast</TabsTrigger>
          <TabsTrigger value="scenarios">Budget Scenarios</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

        <TabsContent value="forecast" className="space-y-6">
          {/* Forecast Controls */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="forecast-period">Forecast Period</Label>
                  <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="next_month">Next Month</SelectItem>
                      <SelectItem value="next_quarter">Next Quarter</SelectItem>
                      <SelectItem value="next_semester">Next Semester</SelectItem>
                      <SelectItem value="next_year">Next Academic Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="forecast-model">AI Model</Label>
                  <Select value={forecastModel} onValueChange={setForecastModel}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ml_enhanced">ML Enhanced</SelectItem>
                      <SelectItem value="time_series">Time Series</SelectItem>
                      <SelectItem value="regression">Linear Regression</SelectItem>
                      <SelectItem value="ensemble">Ensemble Model</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button className="w-full">
                    <Brain className="mr-2 h-4 w-4" />
                    Generate Forecast
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Forecast Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Forecast Trend</CardTitle>
              <CardDescription>AI-predicted revenue with confidence intervals</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis tickFormatter={(value) => `₹${value/1000}K`} />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Area type="monotone" dataKey="actual" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="projected" stackId="2" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Detailed Forecast Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Forecast Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Period</TableHead>
                    <TableHead>Projected Revenue</TableHead>
                    <TableHead>Actual Revenue</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Key Factors</TableHead>
                    <TableHead>Variance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {forecastData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.period}</TableCell>
                      <TableCell>{formatCurrency(item.projected)}</TableCell>
                      <TableCell>
                        {item.actual ? formatCurrency(item.actual) : <span className="text-muted-foreground">Pending</span>}
                      </TableCell>
                      <TableCell className={getConfidenceColor(item.confidence)}>
                        {item.confidence}%
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {item.factors.map((factor, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {item.actual ? (
                          <span className={item.actual >= item.projected ? "text-green-600" : "text-red-600"}>
                            {((item.actual - item.projected) / item.projected * 100).toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {budgetScenarios.map((scenario) => (
              <Card key={scenario.id} className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{scenario.name}</CardTitle>
                    {getRiskBadge(scenario.riskLevel)}
                  </div>
                  <CardDescription>{scenario.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Projected Revenue</span>
                      <span className="font-semibold">{formatCurrency(scenario.projectedRevenue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Projected Expenses</span>
                      <span className="font-semibold">{formatCurrency(scenario.projectedExpenses)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-medium">Net Income</span>
                      <span className="font-bold text-green-600">{formatCurrency(scenario.netIncome)}</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Probability</span>
                      <span>{scenario.probability}%</span>
                    </div>
                    <Progress value={scenario.probability} />
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiInsights.map((insight, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{insight.type}</Badge>
                        <Badge variant={insight.impact === "high" ? "default" : "secondary"}>
                          {insight.impact} impact
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{insight.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Confidence: {insight.confidence}%</span>
                    <Button size="sm" variant="outline">
                      View Analysis
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Collection Optimization</CardTitle>
                <CardDescription>AI-recommended strategies to improve collection rates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Early Payment Incentives</h4>
                      <p className="text-sm text-muted-foreground">3% discount for payments 30 days early</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">+₹180K</div>
                      <div className="text-xs text-muted-foreground">Projected impact</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Automated Reminders</h4>
                      <p className="text-sm text-muted-foreground">Smart reminder scheduling</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">+12%</div>
                      <div className="text-xs text-muted-foreground">Collection rate</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Installment Plans</h4>
                      <p className="text-sm text-muted-foreground">Flexible payment options</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">-8%</div>
                      <div className="text-xs text-muted-foreground">Default rate</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Optimization</CardTitle>
                <CardDescription>Strategies to maximize revenue potential</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Dynamic Pricing</h4>
                      <p className="text-sm text-muted-foreground">Adjust fees based on demand</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-blue-600">+₹250K</div>
                      <div className="text-xs text-muted-foreground">Annual potential</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Value-Added Services</h4>
                      <p className="text-sm text-muted-foreground">Additional fee streams</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-blue-600">+₹120K</div>
                      <div className="text-xs text-muted-foreground">New revenue</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Scholarship Optimization</h4>
                      <p className="text-sm text-muted-foreground">Data-driven scholarship allocation</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-blue-600">+₹80K</div>
                      <div className="text-xs text-muted-foreground">Efficiency gain</div>
                    </div>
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
