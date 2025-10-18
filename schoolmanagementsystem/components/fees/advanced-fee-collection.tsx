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
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { 
  Workflow, 
  Play,
  Pause,
  Settings,
  Clock,
  Users,
  Mail,
  Phone,
  MessageSquare,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Target,
  Filter,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  RefreshCw,
  Bell,
  DollarSign,
  TrendingUp,
  BarChart3
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface CollectionWorkflow {
  id: string
  name: string
  description: string
  type: "automated" | "manual" | "hybrid"
  status: "active" | "inactive" | "draft"
  trigger: "overdue" | "reminder" | "payment_failed" | "custom"
  conditions: WorkflowCondition[]
  actions: WorkflowAction[]
  schedule: WorkflowSchedule
  metrics: WorkflowMetrics
}

interface WorkflowCondition {
  id: string
  type: "days_overdue" | "amount_threshold" | "student_class" | "payment_method" | "custom"
  operator: "equals" | "greater_than" | "less_than" | "contains"
  value: string | number
  logicalOperator?: "AND" | "OR"
}

interface WorkflowAction {
  id: string
  type: "send_email" | "send_sms" | "phone_call" | "late_fee" | "suspension" | "escalation"
  parameters: Record<string, any>
  delay: number
  order: number
}

interface WorkflowSchedule {
  frequency: "immediate" | "daily" | "weekly" | "monthly"
  time?: string
  days?: string[]
  timezone: string
}

interface WorkflowMetrics {
  totalExecutions: number
  successRate: number
  averageCollectionTime: number
  amountCollected: number
  studentsAffected: number
}

interface CollectionCampaign {
  id: string
  name: string
  type: "reminder" | "overdue" | "final_notice" | "custom"
  status: "active" | "completed" | "paused"
  targetAudience: string
  startDate: Date
  endDate: Date
  progress: number
  metrics: CampaignMetrics
}

interface CampaignMetrics {
  totalTargeted: number
  contacted: number
  responded: number
  paid: number
  amountCollected: number
  responseRate: number
  conversionRate: number
}

export function AdvancedFeeCollection() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null)
  const [isCreateWorkflowOpen, setIsCreateWorkflowOpen] = useState(false)
  const [isCreateCampaignOpen, setIsCreateCampaignOpen] = useState(false)

  // Mock data
  const workflows: CollectionWorkflow[] = [
    {
      id: "wf_001",
      name: "Overdue Payment Escalation",
      description: "Automated escalation for overdue payments with progressive actions",
      type: "automated",
      status: "active",
      trigger: "overdue",
      conditions: [
        {
          id: "cond_001",
          type: "days_overdue",
          operator: "greater_than",
          value: 7
        }
      ],
      actions: [
        {
          id: "act_001",
          type: "send_email",
          parameters: { template: "first_reminder" },
          delay: 0,
          order: 1
        },
        {
          id: "act_002",
          type: "send_sms",
          parameters: { template: "urgent_reminder" },
          delay: 3,
          order: 2
        },
        {
          id: "act_003",
          type: "late_fee",
          parameters: { amount: 500, percentage: 5 },
          delay: 7,
          order: 3
        }
      ],
      schedule: {
        frequency: "daily",
        time: "09:00",
        timezone: "Asia/Kolkata"
      },
      metrics: {
        totalExecutions: 245,
        successRate: 78.5,
        averageCollectionTime: 12.3,
        amountCollected: 1250000,
        studentsAffected: 189
      }
    },
    {
      id: "wf_002",
      name: "Payment Failure Recovery",
      description: "Handle failed payment attempts with retry mechanisms",
      type: "hybrid",
      status: "active",
      trigger: "payment_failed",
      conditions: [
        {
          id: "cond_002",
          type: "payment_method",
          operator: "equals",
          value: "online"
        }
      ],
      actions: [
        {
          id: "act_004",
          type: "send_email",
          parameters: { template: "payment_failed" },
          delay: 0,
          order: 1
        },
        {
          id: "act_005",
          type: "phone_call",
          parameters: { script: "payment_assistance" },
          delay: 1,
          order: 2
        }
      ],
      schedule: {
        frequency: "immediate",
        timezone: "Asia/Kolkata"
      },
      metrics: {
        totalExecutions: 89,
        successRate: 65.2,
        averageCollectionTime: 5.8,
        amountCollected: 450000,
        studentsAffected: 67
      }
    }
  ]

  const campaigns: CollectionCampaign[] = [
    {
      id: "camp_001",
      name: "Q2 Fee Collection Drive",
      type: "reminder",
      status: "active",
      targetAudience: "All pending students",
      startDate: new Date("2024-08-01"),
      endDate: new Date("2024-08-31"),
      progress: 75,
      metrics: {
        totalTargeted: 320,
        contacted: 240,
        responded: 156,
        paid: 98,
        amountCollected: 1450000,
        responseRate: 65,
        conversionRate: 40.8
      }
    },
    {
      id: "camp_002",
      name: "Final Notice Campaign",
      type: "final_notice",
      status: "completed",
      targetAudience: "90+ days overdue",
      startDate: new Date("2024-07-15"),
      endDate: new Date("2024-07-30"),
      progress: 100,
      metrics: {
        totalTargeted: 45,
        contacted: 45,
        responded: 32,
        paid: 28,
        amountCollected: 420000,
        responseRate: 71.1,
        conversionRate: 62.2
      }
    }
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      active: "default",
      inactive: "secondary",
      draft: "outline",
      completed: "default",
      paused: "secondary"
    }
    const colors: Record<string, string> = {
      active: "text-green-600",
      inactive: "text-gray-600",
      draft: "text-yellow-600",
      completed: "text-blue-600",
      paused: "text-orange-600"
    }
    return <Badge variant={variants[status]} className={colors[status]}>{status.toUpperCase()}</Badge>
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "automated": return <Workflow className="h-4 w-4 text-blue-600" />
      case "manual": return <Users className="h-4 w-4 text-green-600" />
      case "hybrid": return <Settings className="h-4 w-4 text-purple-600" />
      default: return <Workflow className="h-4 w-4 text-gray-600" />
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Workflow className="mr-3 h-8 w-8 text-blue-600" />
            Advanced Fee Collection Workflows
          </h1>
          <p className="text-muted-foreground">Automate and optimize fee collection processes</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Results
          </Button>
          <Dialog open={isCreateCampaignOpen} onOpenChange={setIsCreateCampaignOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Bell className="mr-2 h-4 w-4" />
                Create Campaign
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Collection Campaign</DialogTitle>
                <DialogDescription>Launch a targeted fee collection campaign</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Campaign Name</Label>
                  <Input placeholder="e.g., August Fee Drive" />
                </div>
                <div>
                  <Label>Campaign Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reminder">Reminder Campaign</SelectItem>
                      <SelectItem value="overdue">Overdue Collection</SelectItem>
                      <SelectItem value="final_notice">Final Notice</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Target Audience</Label>
                  <Textarea placeholder="Describe the target audience criteria" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateCampaignOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateCampaignOpen(false)}>
                  Create Campaign
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog open={isCreateWorkflowOpen} onOpenChange={setIsCreateWorkflowOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Workflow
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Collection Workflow</DialogTitle>
                <DialogDescription>Design an automated fee collection workflow</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Workflow Name</Label>
                  <Input placeholder="e.g., Late Payment Escalation" />
                </div>
                <div>
                  <Label>Workflow Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="automated">Fully Automated</SelectItem>
                      <SelectItem value="manual">Manual Process</SelectItem>
                      <SelectItem value="hybrid">Hybrid Approach</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Trigger Condition</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trigger" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="overdue">Payment Overdue</SelectItem>
                      <SelectItem value="reminder">Reminder Schedule</SelectItem>
                      <SelectItem value="payment_failed">Payment Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateWorkflowOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateWorkflowOpen(false)}>
                  Create Workflow
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Workflows</p>
                <p className="text-3xl font-bold">{workflows.filter(w => w.status === 'active').length}</p>
              </div>
              <Workflow className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">All systems operational</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Collection Rate</p>
                <p className="text-3xl font-bold">84.2%</p>
              </div>
              <Target className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">+5.3% from last month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Amount Recovered</p>
                <p className="text-3xl font-bold">{formatCurrency(1700000)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">This month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Collection Time</p>
                <p className="text-3xl font-bold">9.8 days</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">-2.1 days improvement</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="workflows" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workflows">Collection Workflows</TabsTrigger>
          <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
          <TabsTrigger value="settings">Workflow Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Collection Workflows</CardTitle>
              <CardDescription>Manage automated fee collection processes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workflows.map((workflow) => (
                  <div key={workflow.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getTypeIcon(workflow.type)}
                        <div>
                          <h4 className="font-medium">{workflow.name}</h4>
                          <p className="text-sm text-muted-foreground">{workflow.description}</p>
                        </div>
                        {getStatusBadge(workflow.status)}
                        <Badge variant="outline">{workflow.type}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch checked={workflow.status === 'active'} />
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button size="sm">
                          <Play className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Executions:</span>
                        <div className="text-blue-600">{workflow.metrics.totalExecutions}</div>
                      </div>
                      <div>
                        <span className="font-medium">Success Rate:</span>
                        <div className="text-green-600">{workflow.metrics.successRate}%</div>
                      </div>
                      <div>
                        <span className="font-medium">Amount Collected:</span>
                        <div className="text-green-600">{formatCurrency(workflow.metrics.amountCollected)}</div>
                      </div>
                      <div>
                        <span className="font-medium">Avg Time:</span>
                        <div className="text-muted-foreground">{workflow.metrics.averageCollectionTime} days</div>
                      </div>
                      <div>
                        <span className="font-medium">Students Affected:</span>
                        <div className="text-muted-foreground">{workflow.metrics.studentsAffected}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Collection Campaigns</CardTitle>
              <CardDescription>Monitor ongoing fee collection campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{campaign.name}</h4>
                        <p className="text-sm text-muted-foreground">{campaign.targetAudience}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(campaign.status)}
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{campaign.progress}%</span>
                      </div>
                      <Progress value={campaign.progress} />
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Targeted:</span>
                        <div className="text-muted-foreground">{campaign.metrics.totalTargeted}</div>
                      </div>
                      <div>
                        <span className="font-medium">Response Rate:</span>
                        <div className="text-blue-600">{campaign.metrics.responseRate}%</div>
                      </div>
                      <div>
                        <span className="font-medium">Conversion:</span>
                        <div className="text-green-600">{campaign.metrics.conversionRate}%</div>
                      </div>
                      <div>
                        <span className="font-medium">Collected:</span>
                        <div className="text-green-600">{formatCurrency(campaign.metrics.amountCollected)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Workflow Performance</CardTitle>
                <CardDescription>Success rates and efficiency metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {workflows.map((workflow) => (
                    <div key={workflow.id} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <div className="font-medium">{workflow.name}</div>
                        <div className="text-sm text-muted-foreground">{workflow.metrics.totalExecutions} executions</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">{workflow.metrics.successRate}%</div>
                        <div className="text-sm text-muted-foreground">success rate</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collection Trends</CardTitle>
                <CardDescription>Monthly collection performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">This Month</span>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="font-bold text-green-600">84.2%</span>
                    </div>
                  </div>
                  <Progress value={84.2} />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Last Month</span>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="font-bold text-blue-600">78.9%</span>
                    </div>
                  </div>
                  <Progress value={78.9} />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">3 Months Ago</span>
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="h-4 w-4 text-gray-600" />
                      <span className="font-bold text-gray-600">72.1%</span>
                    </div>
                  </div>
                  <Progress value={72.1} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Workflow Configuration</CardTitle>
              <CardDescription>Global settings for collection workflows</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Default Execution Time</Label>
                    <Select defaultValue="09:00">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch defaultChecked />
                    <Label>Enable automatic workflow execution</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch defaultChecked />
                    <Label>Send execution reports</Label>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label>Maximum retry attempts</Label>
                    <Input type="number" defaultValue="3" />
                  </div>
                  
                  <div>
                    <Label>Escalation threshold (days)</Label>
                    <Input type="number" defaultValue="30" />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label>Enable SMS notifications</Label>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button>Save Configuration</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
