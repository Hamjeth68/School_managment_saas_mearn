"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Brain, TrendingUp, TrendingDown, AlertTriangle, Target, Star, 
  CheckCircle, XCircle, Clock, Users, BookOpen, Award, Zap,
  ArrowUp, ArrowDown, Minus, Eye, Filter, RefreshCw
} from "lucide-react"
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, ScatterPlot,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts"
import { cn } from "@/lib/utils"

interface AIInsight {
  id: string
  type: 'prediction' | 'recommendation' | 'alert' | 'opportunity' | 'intervention'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  confidence: number
  impact: 'low' | 'medium' | 'high'
  category: 'academic' | 'behavioral' | 'attendance' | 'financial' | 'social'
  actionItems: ActionItem[]
  affectedStudents: StudentRisk[]
  createdAt: string
  status: 'new' | 'acknowledged' | 'in_progress' | 'resolved'
  estimatedOutcome: string
  timeframe: string
}

interface ActionItem {
  id: string
  description: string
  assignee: string
  dueDate: string
  status: 'pending' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
}

interface StudentRisk {
  studentId: string
  name: string
  grade: string
  riskScore: number
  riskFactors: string[]
  interventionHistory: string[]
  predictedOutcome: string
}

interface PredictiveModel {
  id: string
  name: string
  description: string
  accuracy: number
  lastTrained: string
  status: 'active' | 'training' | 'inactive'
  predictions: number
  category: string
}

export function AIInsightsEngine() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedPriority, setSelectedPriority] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const mockInsights: AIInsight[] = [
    {
      id: "ai_001",
      type: "prediction",
      priority: "critical",
      title: "Dropout Risk Alert - Immediate Action Required",
      description: "Advanced ML models predict 3 students have >85% probability of dropping out within the next 30 days based on attendance patterns, academic performance decline, and behavioral indicators.",
      confidence: 89,
      impact: "high",
      category: "academic",
      actionItems: [
        {
          id: "action_001",
          description: "Schedule immediate counseling sessions",
          assignee: "School Counselor",
          dueDate: "2024-03-18",
          status: "pending",
          priority: "high"
        },
        {
          id: "action_002", 
          description: "Contact parents for intervention meeting",
          assignee: "Class Teacher",
          dueDate: "2024-03-17",
          status: "pending",
          priority: "high"
        }
      ],
      affectedStudents: [
        {
          studentId: "STU_001",
          name: "Alex Rodriguez",
          grade: "10",
          riskScore: 87,
          riskFactors: ["Chronic absenteeism", "Declining grades", "Social isolation"],
          interventionHistory: ["Academic tutoring (2023)", "Attendance monitoring (2024)"],
          predictedOutcome: "85% dropout probability without intervention"
        }
      ],
      createdAt: "2024-03-16T08:30:00Z",
      status: "new",
      estimatedOutcome: "70% success rate with immediate intervention",
      timeframe: "Next 30 days"
    },
    {
      id: "ai_002",
      type: "opportunity",
      priority: "high",
      title: "Gifted Student Identification",
      description: "AI analysis identifies 15 students showing exceptional learning patterns who may benefit from advanced placement or gifted programs.",
      confidence: 94,
      impact: "medium",
      category: "academic",
      actionItems: [
        {
          id: "action_003",
          description: "Conduct formal gifted assessment",
          assignee: "Academic Coordinator",
          dueDate: "2024-03-25",
          status: "pending",
          priority: "medium"
        }
      ],
      affectedStudents: [
        {
          studentId: "STU_002",
          name: "Sarah Chen",
          grade: "9",
          riskScore: 15,
          riskFactors: [],
          interventionHistory: [],
          predictedOutcome: "95% success in advanced programs"
        }
      ],
      createdAt: "2024-03-15T14:20:00Z",
      status: "acknowledged",
      estimatedOutcome: "Significant academic advancement potential",
      timeframe: "Next semester"
    },
    {
      id: "ai_003",
      type: "alert",
      priority: "high",
      title: "Bullying Pattern Detection",
      description: "Behavioral analysis indicates potential bullying incidents involving 5 students based on social interaction patterns and emotional indicators.",
      confidence: 78,
      impact: "high",
      category: "behavioral",
      actionItems: [
        {
          id: "action_004",
          description: "Investigate reported incidents",
          assignee: "Discipline Committee",
          dueDate: "2024-03-19",
          status: "in_progress",
          priority: "high"
        }
      ],
      affectedStudents: [
        {
          studentId: "STU_003",
          name: "Michael Johnson",
          grade: "8",
          riskScore: 72,
          riskFactors: ["Social withdrawal", "Academic decline", "Behavioral changes"],
          interventionHistory: ["Peer mediation (2024)"],
          predictedOutcome: "Requires immediate support intervention"
        }
      ],
      createdAt: "2024-03-16T11:45:00Z",
      status: "in_progress",
      estimatedOutcome: "Early intervention can prevent escalation",
      timeframe: "Immediate"
    }
  ]

  const mockPredictiveModels: PredictiveModel[] = [
    {
      id: "model_001",
      name: "Academic Performance Predictor",
      description: "Predicts student academic outcomes based on historical performance, attendance, and engagement metrics",
      accuracy: 89.2,
      lastTrained: "2024-03-10T09:00:00Z",
      status: "active",
      predictions: 1247,
      category: "Academic"
    },
    {
      id: "model_002",
      name: "Dropout Risk Assessment",
      description: "Identifies students at risk of dropping out using multi-factor analysis",
      accuracy: 91.5,
      lastTrained: "2024-03-12T14:30:00Z", 
      status: "active",
      predictions: 856,
      category: "Risk Management"
    },
    {
      id: "model_003",
      name: "Intervention Effectiveness",
      description: "Predicts success rates of various intervention strategies",
      accuracy: 85.7,
      lastTrained: "2024-03-08T16:15:00Z",
      status: "active", 
      predictions: 423,
      category: "Intervention"
    },
    {
      id: "model_004",
      name: "Behavioral Pattern Analysis",
      description: "Detects anomalous behavioral patterns and potential issues",
      accuracy: 82.3,
      lastTrained: "2024-03-14T11:20:00Z",
      status: "training",
      predictions: 672,
      category: "Behavioral"
    }
  ]

  const filteredInsights = useMemo(() => {
    return mockInsights.filter(insight => {
      const categoryMatch = selectedCategory === "all" || insight.category === selectedCategory
      const priorityMatch = selectedPriority === "all" || insight.priority === selectedPriority  
      const statusMatch = selectedStatus === "all" || insight.status === selectedStatus
      return categoryMatch && priorityMatch && statusMatch
    })
  }, [selectedCategory, selectedPriority, selectedStatus, mockInsights])

  const insightStats = useMemo(() => {
    const total = mockInsights.length
    const critical = mockInsights.filter(i => i.priority === 'critical').length
    const high = mockInsights.filter(i => i.priority === 'high').length
    const resolved = mockInsights.filter(i => i.status === 'resolved').length
    const avgConfidence = mockInsights.reduce((sum, i) => sum + i.confidence, 0) / total

    return { total, critical, high, resolved, avgConfidence: Math.round(avgConfidence) }
  }, [mockInsights])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'prediction': return <TrendingUp className="h-4 w-4" />
      case 'alert': return <AlertTriangle className="h-4 w-4" />
      case 'opportunity': return <Star className="h-4 w-4" />
      case 'recommendation': return <Target className="h-4 w-4" />
      case 'intervention': return <Zap className="h-4 w-4" />
      default: return <Brain className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive'
      case 'high': return 'default'
      case 'medium': return 'secondary'
      case 'low': return 'outline'
      default: return 'outline'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Brain className="h-8 w-8 text-purple-600" />
            AI Insights Engine
          </h1>
          <p className="text-muted-foreground">Advanced machine learning analytics and predictions</p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={cn("h-4 w-4 mr-2", isRefreshing && "animate-spin")} />
            Refresh Insights
          </Button>
          <Button>
            <Eye className="h-4 w-4 mr-2" />
            View All Models
          </Button>
        </div>
      </div>

      {/* AI Insights Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Insights</p>
                <p className="text-2xl font-bold">{insightStats.total}</p>
              </div>
              <Brain className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Critical Alerts</p>
                <p className="text-2xl font-bold text-red-600">{insightStats.critical}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">High Priority</p>
                <p className="text-2xl font-bold text-orange-600">{insightStats.high}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                <p className="text-2xl font-bold text-green-600">{insightStats.resolved}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Confidence</p>
                <p className="text-2xl font-bold">{insightStats.avgConfidence}%</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="insights" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="insights">Active Insights</TabsTrigger>
          <TabsTrigger value="models">ML Models</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
          <TabsTrigger value="interventions">Interventions</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="academic">Academic</SelectItem>
                <SelectItem value="behavioral">Behavioral</SelectItem>
                <SelectItem value="attendance">Attendance</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="social">Social</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedPriority} onValueChange={setSelectedPriority}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="acknowledged">Acknowledged</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Insights List */}
          <div className="space-y-4">
            {filteredInsights.map((insight) => (
              <Card key={insight.id} className={cn(
                "border-l-4",
                insight.priority === 'critical' && "border-l-red-500",
                insight.priority === 'high' && "border-l-orange-500",
                insight.priority === 'medium' && "border-l-yellow-500",
                insight.priority === 'low' && "border-l-blue-500"
              )}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getInsightIcon(insight.type)}
                      <div>
                        <CardTitle className="text-lg">{insight.title}</CardTitle>
                        <CardDescription>{insight.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getPriorityColor(insight.priority) as any}>
                        {insight.priority}
                      </Badge>
                      <Badge variant="outline">
                        {insight.confidence}% confidence
                      </Badge>
                      <Badge variant="secondary">
                        {insight.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Impact:</span> {insight.impact}
                      </div>
                      <div>
                        <span className="font-medium">Timeframe:</span> {insight.timeframe}
                      </div>
                      <div>
                        <span className="font-medium">Affected:</span> {insight.affectedStudents.length} students
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Action Items:</h4>
                      <div className="space-y-2">
                        {insight.actionItems.map((action) => (
                          <div key={action.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-2">
                              {action.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-500" />}
                              {action.status === 'in_progress' && <Clock className="h-4 w-4 text-yellow-500" />}
                              {action.status === 'pending' && <XCircle className="h-4 w-4 text-gray-400" />}
                              <span className="text-sm">{action.description}</span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Due: {new Date(action.dueDate).toLocaleDateString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-sm text-muted-foreground">
                        Created: {new Date(insight.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button size="sm">
                          Take Action
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="models" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockPredictiveModels.map((model) => (
              <Card key={model.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{model.name}</CardTitle>
                    <Badge variant={model.status === 'active' ? 'default' : model.status === 'training' ? 'secondary' : 'outline'}>
                      {model.status}
                    </Badge>
                  </div>
                  <CardDescription>{model.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Accuracy</span>
                      <span className="text-sm">{model.accuracy}%</span>
                    </div>
                    <Progress value={model.accuracy} className="h-2" />
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Predictions:</span> {model.predictions}
                      </div>
                      <div>
                        <span className="font-medium">Category:</span> {model.category}
                      </div>
                    </div>
                    
                    <div className="text-xs text-muted-foreground">
                      Last trained: {new Date(model.lastTrained).toLocaleDateString()}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Performance
                      </Button>
                      <Button variant="outline" size="sm">
                        Retrain Model
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Prediction Accuracy Trends</CardTitle>
              <CardDescription>Model performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={[
                  { month: 'Jan', academic: 87, dropout: 89, behavioral: 82, intervention: 85 },
                  { month: 'Feb', academic: 88, dropout: 90, behavioral: 83, intervention: 86 },
                  { month: 'Mar', academic: 89, dropout: 91, behavioral: 82, intervention: 86 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[80, 95]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="academic" stroke="#3B82F6" strokeWidth={2} />
                  <Line type="monotone" dataKey="dropout" stroke="#EF4444" strokeWidth={2} />
                  <Line type="monotone" dataKey="behavioral" stroke="#10B981" strokeWidth={2} />
                  <Line type="monotone" dataKey="intervention" stroke="#F59E0B" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interventions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Intervention Success Rates</CardTitle>
              <CardDescription>Effectiveness of different intervention strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Academic Tutoring", success: 78, total: 156, category: "Academic" },
                  { name: "Counseling Sessions", success: 85, total: 89, category: "Behavioral" },
                  { name: "Attendance Monitoring", success: 72, total: 134, category: "Attendance" },
                  { name: "Parent Engagement", success: 81, total: 203, category: "Social" },
                  { name: "Peer Mentoring", success: 69, total: 67, category: "Social" }
                ].map((intervention, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{intervention.name}</p>
                      <p className="text-sm text-muted-foreground">{intervention.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{intervention.success}%</p>
                      <p className="text-xs text-muted-foreground">{intervention.total} cases</p>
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
