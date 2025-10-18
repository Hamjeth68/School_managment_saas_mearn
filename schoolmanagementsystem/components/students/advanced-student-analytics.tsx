"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ComposedChart
} from "recharts"
import { 
  Brain, TrendingUp, TrendingDown, Users, GraduationCap, DollarSign, 
  AlertTriangle, Download, Target, Award, Clock, BookOpen, Activity, 
  Zap, Globe, BarChart3, RefreshCw, Share, Settings, Star, CheckCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface StudentAnalytics {
  id: string
  name: string
  grade: string
  academicScore: number
  attendanceRate: number
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  predictedGPA: number
  subjects: SubjectPerformance[]
}

interface SubjectPerformance {
  subject: string
  currentScore: number
  trend: 'improving' | 'declining' | 'stable'
  engagement: number
}

interface AIInsight {
  id: string
  type: 'prediction' | 'recommendation' | 'alert' | 'opportunity'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  confidence: number
  actionItems: string[]
  affectedStudents: string[]
}

export function AdvancedStudentAnalytics() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedTimeframe, setSelectedTimeframe] = useState("semester")
  const [selectedGrade, setSelectedGrade] = useState("all")
  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(true)
  const [powerBIConnected, setPowerBIConnected] = useState(false)

  // Advanced mock data
  const mockStudentAnalytics: StudentAnalytics[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      grade: "10",
      academicScore: 92,
      attendanceRate: 96,
      riskLevel: 'low',
      predictedGPA: 3.8,
      subjects: [
        { subject: "Mathematics", currentScore: 94, trend: 'improving', engagement: 9 },
        { subject: "Science", currentScore: 91, trend: 'improving', engagement: 8 },
        { subject: "English", currentScore: 89, trend: 'declining', engagement: 7 }
      ]
    },
    {
      id: "2", 
      name: "Michael Chen",
      grade: "10",
      academicScore: 78,
      attendanceRate: 82,
      riskLevel: 'high',
      predictedGPA: 2.8,
      subjects: [
        { subject: "Mathematics", currentScore: 72, trend: 'declining', engagement: 5 },
        { subject: "Science", currentScore: 80, trend: 'improving', engagement: 6 },
        { subject: "English", currentScore: 82, trend: 'improving', engagement: 7 }
      ]
    }
  ]

  const mockAIInsights: AIInsight[] = [
    {
      id: "1",
      type: "prediction",
      priority: "high",
      title: "Academic Decline Risk Detected",
      description: "5 students showing early warning signs of performance decline based on attendance and engagement patterns.",
      confidence: 87,
      actionItems: [
        "Schedule individual meetings with at-risk students",
        "Implement targeted tutoring programs",
        "Increase parent communication frequency"
      ],
      affectedStudents: ["2", "15", "23", "31", "42"]
    },
    {
      id: "2",
      type: "opportunity", 
      priority: "medium",
      title: "High Achiever Advancement",
      description: "12 students consistently performing above grade level and could benefit from advanced coursework.",
      confidence: 92,
      actionItems: [
        "Evaluate for advanced placement programs",
        "Provide enrichment activities", 
        "Consider grade acceleration assessment"
      ],
      affectedStudents: ["1", "7", "12", "18", "25", "33"]
    },
    {
      id: "3",
      type: "alert",
      priority: "critical", 
      title: "Attendance Crisis Alert",
      description: "3 students have missed more than 20% of classes, triggering intervention protocols.",
      confidence: 95,
      actionItems: [
        "Immediate family contact required",
        "Social worker intervention",
        "Develop attendance recovery plan"
      ],
      affectedStudents: ["8", "19", "34"]
    }
  ]

  // Advanced KPI calculations
  const advancedKPIs = useMemo(() => {
    const totalStudents = 1250
    const highRiskStudents = 45
    const averageGPA = 3.2
    const averageAttendance = 89.5
    const averageEngagement = 82.3
    const interventionSuccess = 78.5
    const predictiveAccuracy = 89.2

    return {
      totalStudents,
      highRiskStudents,
      averageGPA,
      averageAttendance,
      averageEngagement,
      interventionSuccess,
      predictiveAccuracy
    }
  }, [])

  // Power BI Integration Component
  const PowerBIEmbed = () => (
    <Card className="h-[600px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Power BI Analytics Dashboard
            </CardTitle>
            <CardDescription>Interactive business intelligence reports</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-[500px]">
        {powerBIConnected ? (
          <div className="h-full bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg border-2 border-blue-200 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Power BI Dashboard Active</h3>
              <p className="text-blue-600">Interactive reports are embedded and synchronized</p>
              <div className="mt-4 flex gap-2 justify-center">
                <Badge className="bg-green-100 text-green-800">Connected</Badge>
                <Badge className="bg-blue-100 text-blue-800">Real-time Data</Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
            <BarChart3 className="h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Power BI Integration</h3>
            <p className="text-gray-500 text-center mb-4 max-w-md">
              Connect your Power BI workspace to embed interactive reports and dashboards directly into the student management system.
            </p>
            <div className="space-y-3 w-full max-w-sm">
              <div>
                <Label htmlFor="workspace-id">Workspace ID</Label>
                <Input id="workspace-id" placeholder="Enter Power BI Workspace ID" />
              </div>
              <div>
                <Label htmlFor="report-id">Report ID</Label>
                <Input id="report-id" placeholder="Enter Power BI Report ID" />
              </div>
              <Button className="w-full" onClick={() => setPowerBIConnected(true)}>
                <Globe className="h-4 w-4 mr-2" />
                Connect Power BI
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )

  // AI Insights Component
  const AIInsightsPanel = () => (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI-Powered Insights
            </CardTitle>
            <CardDescription>Machine learning analytics and predictions</CardDescription>
          </div>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
            {mockAIInsights.length} Active Insights
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockAIInsights.map((insight) => (
            <div key={insight.id} className={cn(
              "p-4 rounded-lg border-l-4",
              insight.priority === 'critical' && "border-red-500 bg-red-50",
              insight.priority === 'high' && "border-orange-500 bg-orange-50", 
              insight.priority === 'medium' && "border-yellow-500 bg-yellow-50",
              insight.priority === 'low' && "border-blue-500 bg-blue-50"
            )}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {insight.type === 'prediction' && <TrendingUp className="h-4 w-4" />}
                  {insight.type === 'alert' && <AlertTriangle className="h-4 w-4" />}
                  {insight.type === 'opportunity' && <Star className="h-4 w-4" />}
                  {insight.type === 'recommendation' && <Target className="h-4 w-4" />}
                  <h4 className="font-semibold">{insight.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {insight.confidence}% confidence
                  </Badge>
                  <Badge variant={
                    insight.priority === 'critical' ? 'destructive' :
                    insight.priority === 'high' ? 'default' :
                    insight.priority === 'medium' ? 'secondary' : 'outline'
                  }>
                    {insight.priority}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-500">Recommended Actions:</p>
                <ul className="text-xs space-y-1">
                  {insight.actionItems.map((action, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t">
                <span className="text-xs text-gray-500">
                  Affects {insight.affectedStudents.length} students
                </span>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

  // Predictive Analytics Component
  const PredictiveAnalytics = () => {
    const riskDistribution = [
      { name: 'Low Risk', value: 65, count: 812, color: '#10B981' },
      { name: 'Medium Risk', value: 25, count: 312, color: '#F59E0B' },
      { name: 'High Risk', value: 8, count: 100, color: '#EF4444' },
      { name: 'Critical Risk', value: 2, count: 26, color: '#7C2D12' }
    ]

    const performancePrediction = [
      { month: 'Current', actual: 78, predicted: 78, confidence: 95 },
      { month: 'Next Month', actual: null, predicted: 79, confidence: 87 },
      { month: 'Month +2', actual: null, predicted: 81, confidence: 82 },
      { month: 'Month +3', actual: null, predicted: 83, confidence: 78 },
      { month: 'Month +4', actual: null, predicted: 85, confidence: 74 },
      { month: 'Month +5', actual: null, predicted: 86, confidence: 69 }
    ]

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Risk Assessment Distribution
            </CardTitle>
            <CardDescription>Student risk levels based on multiple factors</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value}%`, name]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {riskDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.count} students</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Performance Prediction
            </CardTitle>
            <CardDescription>6-month academic performance forecast</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={performancePrediction}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[70, 90]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#10B981" strokeWidth={3} name="Actual Performance" />
                <Line type="monotone" dataKey="predicted" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 5" name="Predicted Performance" />
                <Bar dataKey="confidence" fill="#3B82F6" fillOpacity={0.1} name="Confidence %" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Advanced Header with Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Brain className="h-8 w-8 text-purple-600" />
            Advanced Student Analytics
          </h1>
          <p className="text-muted-foreground">AI-powered insights with Power BI integration</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center space-x-2">
            <Switch
              id="realtime"
              checked={isRealTimeEnabled}
              onCheckedChange={setIsRealTimeEnabled}
            />
            <Label htmlFor="realtime" className="text-sm">Real-time updates</Label>
          </div>
          
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="semester">This Semester</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Grades</SelectItem>
              <SelectItem value="9">Grade 9</SelectItem>
              <SelectItem value="10">Grade 10</SelectItem>
              <SelectItem value="11">Grade 11</SelectItem>
              <SelectItem value="12">Grade 12</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Advanced KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {[
          { title: "Total Students", value: advancedKPIs.totalStudents, icon: Users, color: "blue" },
          { title: "High Risk", value: advancedKPIs.highRiskStudents, icon: AlertTriangle, color: "red" },
          { title: "Avg GPA", value: advancedKPIs.averageGPA, icon: GraduationCap, color: "green" },
          { title: "Attendance", value: `${advancedKPIs.averageAttendance}%`, icon: Clock, color: "purple" },
          { title: "Engagement", value: `${advancedKPIs.averageEngagement}%`, icon: Activity, color: "orange" },
          { title: "AI Accuracy", value: `${advancedKPIs.predictiveAccuracy}%`, icon: Brain, color: "indigo" },
          { title: "Success Rate", value: `${advancedKPIs.interventionSuccess}%`, icon: Target, color: "emerald" }
        ].map((kpi, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                  <p className="text-2xl font-bold">{kpi.value}</p>
                </div>
                <kpi.icon className={`h-8 w-8 text-${kpi.color}-500`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="powerbi">Power BI</TabsTrigger>
          <TabsTrigger value="predictive">Predictive</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="realtime">Real-time</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Academic Performance Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Academic Performance Trends</CardTitle>
                  <CardDescription>Multi-dimensional performance analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <RadarChart data={mockStudentAnalytics[0].subjects}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis domain={[0, 100]} />
                      <Radar name="Current Score" dataKey="currentScore" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                      <Radar name="Engagement" dataKey="engagement" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                      <Tooltip />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights Sidebar */}
            <div className="space-y-6">
              <AIInsightsPanel />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="powerbi" className="space-y-6">
          <PowerBIEmbed />
        </TabsContent>

        <TabsContent value="predictive" className="space-y-6">
          <PredictiveAnalytics />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <AIInsightsPanel />
        </TabsContent>

        <TabsContent value="realtime" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Real-time Analytics Stream
              </CardTitle>
              <CardDescription>Live data updates and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">Real-time data sync active</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Connected</Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">1,247</p>
                        <p className="text-sm text-muted-foreground">Active Students</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">89.5%</p>
                        <p className="text-sm text-muted-foreground">Live Attendance</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-orange-600">12</p>
                        <p className="text-sm text-muted-foreground">Active Alerts</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
