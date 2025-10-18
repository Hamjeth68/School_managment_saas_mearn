"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { 
  Mail, 
  MessageSquare, 
  Phone, 
  Bell, 
  Send,
  Calendar,
  Users,
  Target,
  BarChart3,
  Settings,
  Plus,
  Edit,
  Trash2,
  Play,
  Pause,
  Eye,
  Download,
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

interface CommunicationTemplate {
  id: string
  name: string
  type: "reminder" | "overdue" | "welcome" | "receipt" | "custom"
  channel: "email" | "sms" | "whatsapp" | "push" | "voice"
  subject: string
  content: string
  variables: string[]
  isActive: boolean
  usage: number
  effectiveness: number
}

interface CommunicationCampaign {
  id: string
  name: string
  type: "scheduled" | "triggered" | "manual"
  status: "active" | "paused" | "completed" | "draft"
  targetAudience: string
  totalRecipients: number
  sent: number
  delivered: number
  opened: number
  clicked: number
  responded: number
  schedule?: string
  trigger?: string
}

interface AutomationRule {
  id: string
  name: string
  trigger: string
  conditions: string[]
  actions: string[]
  isActive: boolean
  executionCount: number
  successRate: number
}

export function AutomatedCommunicationCenter() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedTemplate, setSelectedTemplate] = useState<CommunicationTemplate | null>(null);
  const [showCreateTemplate, setShowCreateTemplate] = useState(false);

  // Mock data
  const templates: CommunicationTemplate[] = [
    {
      id: "temp_001",
      name: "Fee Due Reminder",
      type: "reminder",
      channel: "email",
      subject: "Fee Payment Reminder - {{student_name}}",
      content: "Dear {{parent_name}}, This is a friendly reminder that {{student_name}}'s fee of {{amount}} is due on {{due_date}}.",
      variables: ["student_name", "parent_name", "amount", "due_date"],
      isActive: true,
      usage: 1250,
      effectiveness: 78.5
    },
    {
      id: "temp_002",
      name: "Overdue Notice",
      type: "overdue",
      channel: "sms",
      subject: "",
      content: "URGENT: {{student_name}}'s fee of {{amount}} is overdue. Please pay immediately to avoid late charges.",
      variables: ["student_name", "amount"],
      isActive: true,
      usage: 340,
      effectiveness: 85.2
    },
    {
      id: "temp_003",
      name: "Payment Receipt",
      type: "receipt",
      channel: "email",
      subject: "Payment Receipt - {{receipt_number}}",
      content: "Thank you for your payment of {{amount}} for {{student_name}}. Receipt number: {{receipt_number}}",
      variables: ["student_name", "amount", "receipt_number"],
      isActive: true,
      usage: 2180,
      effectiveness: 92.1
    }
  ];

  const campaigns: CommunicationCampaign[] = [
    {
      id: "camp_001",
      name: "Monthly Fee Reminders",
      type: "scheduled",
      status: "active",
      targetAudience: "All parents with pending fees",
      totalRecipients: 450,
      sent: 450,
      delivered: 442,
      opened: 385,
      clicked: 156,
      responded: 89,
      schedule: "Every month on 25th"
    },
    {
      id: "camp_002",
      name: "Overdue Follow-up",
      type: "triggered",
      status: "active",
      targetAudience: "Parents with overdue fees > 7 days",
      totalRecipients: 78,
      sent: 78,
      delivered: 76,
      opened: 62,
      clicked: 34,
      responded: 28,
      trigger: "Fee overdue > 7 days"
    }
  ];

  const automationRules: AutomationRule[] = [
    {
      id: "rule_001",
      name: "Smart Reminder Sequence",
      trigger: "Fee due in 7 days",
      conditions: ["Student is active", "Parent has email", "No payment in last 30 days"],
      actions: ["Send email reminder", "Schedule SMS if no response in 3 days", "Log interaction"],
      isActive: true,
      executionCount: 1250,
      successRate: 76.8
    },
    {
      id: "rule_002",
      name: "Escalation Protocol",
      trigger: "Fee overdue > 15 days",
      conditions: ["Amount > ₹10,000", "Previous reminders sent"],
      actions: ["Send urgent notice", "CC principal", "Schedule phone call", "Flag for manual review"],
      isActive: true,
      executionCount: 89,
      successRate: 92.1
    }
  ];

  const communicationStats = {
    totalSent: 15420,
    deliveryRate: 97.8,
    openRate: 68.5,
    responseRate: 34.2,
    costPerMessage: 0.85,
    roi: 450
  };

  function formatPercentage(value: number) {
    return `${value.toFixed(1)}%`;
  }

  function getStatusBadge(status: string) {
    const variants: Record<string, any> = {
      active: "default",
      paused: "secondary",
      completed: "outline",
      draft: "destructive"
    };
    return <Badge variant={variants[status]}>{status.toUpperCase()}</Badge>;
  }

  function getChannelIcon(channel: string) {
    switch (channel) {
      case "email": return <Mail className="h-4 w-4" />;
      case "sms": return <MessageSquare className="h-4 w-4" />;
      case "whatsapp": return <MessageSquare className="h-4 w-4" />;
      case "push": return <Bell className="h-4 w-4" />;
      case "voice": return <Phone className="h-4 w-4" />;
      default: return <Mail className="h-4 w-4" />;
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Zap className="mr-3 h-8 w-8 text-blue-600" />
            Automated Communication Center
          </h1>
          <p className="text-muted-foreground">Intelligent fee communication and reminder automation</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Campaign
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-6 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Messages Sent</p>
                <p className="text-2xl font-bold">{communicationStats.totalSent.toLocaleString()}</p>
              </div>
              <Send className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">+12% this month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Delivery Rate</p>
                <p className="text-2xl font-bold">{formatPercentage(communicationStats.deliveryRate)}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <Progress value={communicationStats.deliveryRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Open Rate</p>
                <p className="text-2xl font-bold">{formatPercentage(communicationStats.openRate)}</p>
              </div>
              <Eye className="h-8 w-8 text-purple-600" />
            </div>
            <Progress value={communicationStats.openRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Response Rate</p>
                <p className="text-2xl font-bold">{formatPercentage(communicationStats.responseRate)}</p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
            <Progress value={communicationStats.responseRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cost per Message</p>
                <p className="text-2xl font-bold">₹{communicationStats.costPerMessage}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-red-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">-8% optimized</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">ROI</p>
                <p className="text-2xl font-bold">{communicationStats.roi}%</p>
              </div>
              <Target className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">Excellent performance</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* Active Campaigns */}
          <Card>
            <CardHeader>
              <CardTitle>Active Campaigns</CardTitle>
              <CardDescription>Currently running communication campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.filter(c => c.status === "active").map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{campaign.name}</h4>
                        {getStatusBadge(campaign.status)}
                        <Badge variant="outline">{campaign.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{campaign.targetAudience}</p>
                      <div className="flex space-x-6 mt-2 text-sm">
                        <span>Sent: {campaign.sent}</span>
                        <span>Delivered: {campaign.delivered}</span>
                        <span>Opened: {campaign.opened}</span>
                        <span>Responded: {campaign.responded}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Pause className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Messages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Mail className="h-4 w-4 text-blue-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Fee Due Reminder sent</p>
                      <p className="text-xs text-muted-foreground">To 45 parents • 2 hours ago</p>
                    </div>
                    <Badge variant="outline">Email</Badge>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <MessageSquare className="h-4 w-4 text-green-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Overdue SMS sent</p>
                      <p className="text-xs text-muted-foreground">To 12 parents • 4 hours ago</p>
                    </div>
                    <Badge variant="outline">SMS</Badge>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Bell className="h-4 w-4 text-purple-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Payment receipts sent</p>
                      <p className="text-xs text-muted-foreground">To 89 parents • 6 hours ago</p>
                    </div>
                    <Badge variant="outline">Push</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Automation Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {automationRules.slice(0, 3).map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm font-medium">{rule.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Executed {rule.executionCount} times
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">
                          {formatPercentage(rule.successRate)}
                        </p>
                        <p className="text-xs text-muted-foreground">Success rate</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Communication Templates</h3>
            <Button onClick={() => setShowCreateTemplate(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <div className="flex items-center space-x-2">
                      {getChannelIcon(template.channel)}
                      <Switch checked={template.isActive} />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Badge variant="outline">{template.type}</Badge>
                    <Badge variant="secondary">{template.channel}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium">Subject:</p>
                      <p className="text-sm text-muted-foreground">{template.subject || "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Content Preview:</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {template.content.substring(0, 100)}...
                      </p>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Used: {template.usage} times</span>
                      <span className="text-green-600">
                        {formatPercentage(template.effectiveness)} effective
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className="mr-1 h-3 w-3" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Communication Campaigns</CardTitle>
              <CardDescription>Manage scheduled and triggered communication campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Campaign Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Delivery Rate</TableHead>
                    <TableHead>Response Rate</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaigns.map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{campaign.type}</Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                      <TableCell>{campaign.totalRecipients}</TableCell>
                      <TableCell>
                        {formatPercentage((campaign.delivered / campaign.sent) * 100)}
                      </TableCell>
                      <TableCell>
                        {formatPercentage((campaign.responded / campaign.delivered) * 100)}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            {campaign.status === "active" ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Automation Rules</CardTitle>
              <CardDescription>Smart automation rules for fee communication</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {automationRules.map((rule) => (
                  <div key={rule.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{rule.name}</h4>
                        <Switch checked={rule.isActive} />
                        <Badge variant="outline">
                          {formatPercentage(rule.successRate)} success
                        </Badge>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-muted-foreground">Trigger:</p>
                        <p>{rule.trigger}</p>
                      </div>
                      <div>
                        <p className="font-medium text-muted-foreground">Conditions:</p>
                        <ul className="list-disc list-inside">
                          {rule.conditions.map((condition, index) => (
                            <li key={index}>{condition}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-muted-foreground">Actions:</p>
                        <ul className="list-disc list-inside">
                          {rule.actions.map((action, index) => (
                            <li key={index}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mt-3 text-xs text-muted-foreground">
                      Executed {rule.executionCount} times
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
                <CardTitle>Channel Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>Email</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">68.5% open rate</div>
                      <div className="text-xs text-muted-foreground">8,420 sent</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>SMS</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">94.2% delivery rate</div>
                      <div className="text-xs text-muted-foreground">3,250 sent</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4" />
                      <span>Push Notifications</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">45.8% open rate</div>
                      <div className="text-xs text-muted-foreground">2,180 sent</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Response Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Immediate Response (&lt; 1 hour)</span>
                    <span className="text-sm font-medium">23.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Same Day Response</span>
                    <span className="text-sm font-medium">45.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Within 3 Days</span>
                    <span className="text-sm font-medium">68.9%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Within 1 Week</span>
                    <span className="text-sm font-medium">78.4%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
