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
  Link, 
  Database, 
  Cloud, 
  Settings,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  Shield,
  RefreshCw,
  Play,
  Pause,
  Eye,
  Edit,
  Trash2,
  Plus,
  Download,
  Upload,
  Activity,
  BarChart3,
  FileText,
  CreditCard,
  Building2,
  Smartphone,
  Globe,
  Key,
  Lock
} from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface Integration {
  id: string
  name: string
  type: "payment_gateway" | "erp" | "accounting" | "banking" | "mobile_app" | "api" | "webhook"
  provider: string
  status: "active" | "inactive" | "error" | "pending"
  lastSync: Date
  syncFrequency: "real_time" | "hourly" | "daily" | "weekly" | "manual"
  dataFlow: "bidirectional" | "inbound" | "outbound"
  recordsProcessed: number
  errorCount: number
  configuration: Record<string, any>
}

interface SyncLog {
  id: string
  integrationId: string
  timestamp: Date
  status: "success" | "failed" | "partial"
  recordsProcessed: number
  errors: string[]
  duration: number
  dataType: string
}

interface APIEndpoint {
  id: string
  name: string
  method: "GET" | "POST" | "PUT" | "DELETE"
  path: string
  description: string
  isActive: boolean
  authentication: "api_key" | "oauth" | "basic" | "none"
  rateLimit: number
  usage: number
  lastUsed: Date
}

export function FeeIntegrationHub() {
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newIntegration, setNewIntegration] = useState({
    name: "",
    type: "",
    provider: "",
    syncFrequency: "daily"
  })

  // Mock integration data
  const integrations: Integration[] = [
    {
      id: "int_001",
      name: "Razorpay Payment Gateway",
      type: "payment_gateway",
      provider: "Razorpay",
      status: "active",
      lastSync: new Date("2024-08-29T10:30:00"),
      syncFrequency: "real_time",
      dataFlow: "bidirectional",
      recordsProcessed: 1250,
      errorCount: 2,
      configuration: {
        apiKey: "rzp_test_***",
        webhookUrl: "https://school.com/webhooks/razorpay",
        autoCapture: true
      }
    },
    {
      id: "int_002",
      name: "Tally ERP Integration",
      type: "erp",
      provider: "Tally Solutions",
      status: "active",
      lastSync: new Date("2024-08-29T06:00:00"),
      syncFrequency: "daily",
      dataFlow: "outbound",
      recordsProcessed: 450,
      errorCount: 0,
      configuration: {
        serverUrl: "http://192.168.1.100:9000",
        company: "ABC School",
        syncVouchers: true
      }
    },
    {
      id: "int_003",
      name: "HDFC Bank API",
      type: "banking",
      provider: "HDFC Bank",
      status: "error",
      lastSync: new Date("2024-08-28T18:45:00"),
      syncFrequency: "hourly",
      dataFlow: "inbound",
      recordsProcessed: 0,
      errorCount: 15,
      configuration: {
        clientId: "hdfc_***",
        accountNumber: "***1234",
        autoReconcile: true
      }
    },
    {
      id: "int_004",
      name: "Parent Mobile App",
      type: "mobile_app",
      provider: "Internal",
      status: "active",
      lastSync: new Date("2024-08-29T11:15:00"),
      syncFrequency: "real_time",
      dataFlow: "bidirectional",
      recordsProcessed: 890,
      errorCount: 1,
      configuration: {
        pushNotifications: true,
        offlineSync: true,
        biometricAuth: true
      }
    }
  ]

  const syncLogs: SyncLog[] = [
    {
      id: "sync_001",
      integrationId: "int_001",
      timestamp: new Date("2024-08-29T10:30:00"),
      status: "success",
      recordsProcessed: 45,
      errors: [],
      duration: 2.3,
      dataType: "payments"
    },
    {
      id: "sync_002",
      integrationId: "int_002",
      timestamp: new Date("2024-08-29T06:00:00"),
      status: "success",
      recordsProcessed: 120,
      errors: [],
      duration: 15.7,
      dataType: "fee_vouchers"
    },
    {
      id: "sync_003",
      integrationId: "int_003",
      timestamp: new Date("2024-08-28T18:45:00"),
      status: "failed",
      recordsProcessed: 0,
      errors: ["Authentication failed", "Invalid account number"],
      duration: 0.5,
      dataType: "bank_statements"
    }
  ]

  const apiEndpoints: APIEndpoint[] = [
    {
      id: "api_001",
      name: "Get Student Fees",
      method: "GET",
      path: "/api/v1/students/{id}/fees",
      description: "Retrieve fee details for a specific student",
      isActive: true,
      authentication: "api_key",
      rateLimit: 1000,
      usage: 450,
      lastUsed: new Date("2024-08-29T11:30:00")
    },
    {
      id: "api_002",
      name: "Process Payment",
      method: "POST",
      path: "/api/v1/payments",
      description: "Process fee payment for a student",
      isActive: true,
      authentication: "oauth",
      rateLimit: 500,
      usage: 125,
      lastUsed: new Date("2024-08-29T10:45:00")
    },
    {
      id: "api_003",
      name: "Fee Structure",
      method: "GET",
      path: "/api/v1/fee-structures",
      description: "Get current fee structures and templates",
      isActive: true,
      authentication: "api_key",
      rateLimit: 200,
      usage: 89,
      lastUsed: new Date("2024-08-29T09:15:00")
    }
  ]

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      active: "default",
      inactive: "secondary",
      error: "destructive",
      pending: "outline",
      success: "default",
      failed: "destructive",
      partial: "secondary"
    }
    const colors: Record<string, string> = {
      active: "text-green-600",
      inactive: "text-gray-600",
      error: "text-red-600",
      pending: "text-yellow-600",
      success: "text-green-600",
      failed: "text-red-600",
      partial: "text-yellow-600"
    }
    return <Badge variant={variants[status]} className={colors[status]}>{status.toUpperCase()}</Badge>
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "payment_gateway": return <CreditCard className="h-4 w-4" />
      case "erp": return <Building2 className="h-4 w-4" />
      case "accounting": return <BarChart3 className="h-4 w-4" />
      case "banking": return <Database className="h-4 w-4" />
      case "mobile_app": return <Smartphone className="h-4 w-4" />
      case "api": return <Globe className="h-4 w-4" />
      case "webhook": return <Zap className="h-4 w-4" />
      default: return <Link className="h-4 w-4" />
    }
  }

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString()
  }

  const handleCreateIntegration = () => {
    // Implementation for creating new integration
    console.log("Creating integration:", newIntegration)
    setIsCreateDialogOpen(false)
    setNewIntegration({ name: "", type: "", provider: "", syncFrequency: "daily" })
  }

  const handleSyncNow = (integrationId: string) => {
    // Implementation for manual sync
    console.log("Syncing integration:", integrationId)
  }

  const handleToggleIntegration = (integrationId: string) => {
    // Implementation for enabling/disabling integration
    console.log("Toggling integration:", integrationId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Link className="mr-3 h-8 w-8 text-blue-600" />
            Fee Integration Hub
          </h1>
          <p className="text-muted-foreground">Manage external system integrations and API connections</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Logs
          </Button>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Hub Settings
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Integration
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Integration</DialogTitle>
                <DialogDescription>
                  Connect a new external system to your fee management platform
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="integration-name">Integration Name</Label>
                  <Input
                    id="integration-name"
                    value={newIntegration.name}
                    onChange={(e) => setNewIntegration({...newIntegration, name: e.target.value})}
                    placeholder="e.g., PayU Payment Gateway"
                  />
                </div>
                <div>
                  <Label htmlFor="integration-type">Type</Label>
                  <Select value={newIntegration.type} onValueChange={(value) => setNewIntegration({...newIntegration, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select integration type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payment_gateway">Payment Gateway</SelectItem>
                      <SelectItem value="erp">ERP System</SelectItem>
                      <SelectItem value="accounting">Accounting Software</SelectItem>
                      <SelectItem value="banking">Banking API</SelectItem>
                      <SelectItem value="mobile_app">Mobile Application</SelectItem>
                      <SelectItem value="api">REST API</SelectItem>
                      <SelectItem value="webhook">Webhook</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="integration-provider">Provider</Label>
                  <Input
                    id="integration-provider"
                    value={newIntegration.provider}
                    onChange={(e) => setNewIntegration({...newIntegration, provider: e.target.value})}
                    placeholder="e.g., PayU, Tally, QuickBooks"
                  />
                </div>
                <div>
                  <Label htmlFor="sync-frequency">Sync Frequency</Label>
                  <Select value={newIntegration.syncFrequency} onValueChange={(value) => setNewIntegration({...newIntegration, syncFrequency: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="real_time">Real-time</SelectItem>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateIntegration}>
                  Create Integration
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Integration Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Integrations</p>
                <p className="text-3xl font-bold">{integrations.filter(i => i.status === 'active').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">All systems operational</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Records Processed</p>
                <p className="text-3xl font-bold">{integrations.reduce((sum, i) => sum + i.recordsProcessed, 0).toLocaleString()}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">+12% from last month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Error Rate</p>
                <p className="text-3xl font-bold text-red-600">
                  {((integrations.reduce((sum, i) => sum + i.errorCount, 0) / integrations.reduce((sum, i) => sum + i.recordsProcessed, 0)) * 100).toFixed(1)}%
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="text-xs text-red-600 mt-2">Needs attention</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">API Usage</p>
                <p className="text-3xl font-bold">{apiEndpoints.reduce((sum, api) => sum + api.usage, 0)}</p>
              </div>
              <Globe className="h-8 w-8 text-purple-600" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">This month</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="integrations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="sync_logs">Sync Logs</TabsTrigger>
          <TabsTrigger value="api_endpoints">API Endpoints</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
        </TabsList>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Integrations</CardTitle>
              <CardDescription>Manage your external system connections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {integrations.map((integration) => (
                  <div key={integration.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getTypeIcon(integration.type)}
                        <div>
                          <h4 className="font-medium">{integration.name}</h4>
                          <p className="text-sm text-muted-foreground">{integration.provider}</p>
                        </div>
                        {getStatusBadge(integration.status)}
                        <Badge variant="outline">{integration.type.replace('_', ' ')}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" onClick={() => handleSyncNow(integration.id)}>
                          <RefreshCw className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings className="h-3 w-3" />
                        </Button>
                        <Switch 
                          checked={integration.status === 'active'}
                          onCheckedChange={() => handleToggleIntegration(integration.id)}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Last Sync:</span>
                        <div className="text-muted-foreground">
                          {formatTimestamp(integration.lastSync)}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Frequency:</span>
                        <div className="text-muted-foreground capitalize">
                          {integration.syncFrequency.replace('_', ' ')}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Records:</span>
                        <div className="text-green-600">
                          {integration.recordsProcessed.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Errors:</span>
                        <div className={integration.errorCount > 0 ? "text-red-600" : "text-green-600"}>
                          {integration.errorCount}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Data Flow:</span>
                        <div className="text-muted-foreground capitalize">
                          {integration.dataFlow}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sync_logs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Synchronization Logs</CardTitle>
              <CardDescription>Monitor data sync activities and troubleshoot issues</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Integration</TableHead>
                    <TableHead>Data Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Records</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Errors</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {syncLogs.map((log) => {
                    const integration = integrations.find(i => i.id === log.integrationId)
                    return (
                      <TableRow key={log.id}>
                        <TableCell className="font-mono text-sm">
                          {formatTimestamp(log.timestamp)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {integration && getTypeIcon(integration.type)}
                            <span>{integration?.name || 'Unknown'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize">{log.dataType.replace('_', ' ')}</TableCell>
                        <TableCell>{getStatusBadge(log.status)}</TableCell>
                        <TableCell>{log.recordsProcessed.toLocaleString()}</TableCell>
                        <TableCell>{log.duration}s</TableCell>
                        <TableCell>
                          {log.errors.length > 0 ? (
                            <Badge variant="destructive">{log.errors.length}</Badge>
                          ) : (
                            <Badge variant="outline">0</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api_endpoints" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>API Endpoints</CardTitle>
              <CardDescription>Manage and monitor API access points</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiEndpoints.map((endpoint) => (
                  <div key={endpoint.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline">{endpoint.method}</Badge>
                        <div>
                          <h4 className="font-medium">{endpoint.name}</h4>
                          <p className="text-sm text-muted-foreground font-mono">{endpoint.path}</p>
                        </div>
                        {endpoint.isActive ? (
                          <Badge variant="default">Active</Badge>
                        ) : (
                          <Badge variant="secondary">Inactive</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Switch checked={endpoint.isActive} />
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">{endpoint.description}</p>
                    
                    <div className="grid grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Authentication:</span>
                        <div className="text-muted-foreground flex items-center">
                          <Key className="h-3 w-3 mr-1" />
                          {endpoint.authentication.replace('_', ' ')}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Rate Limit:</span>
                        <div className="text-muted-foreground">
                          {endpoint.rateLimit}/hour
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Usage:</span>
                        <div className="text-blue-600">
                          {endpoint.usage} requests
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Usage %:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={(endpoint.usage / endpoint.rateLimit) * 100} className="w-16" />
                          <span className="text-xs">{Math.round((endpoint.usage / endpoint.rateLimit) * 100)}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Last Used:</span>
                        <div className="text-muted-foreground">
                          {formatTimestamp(endpoint.lastUsed)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Webhook Configuration</CardTitle>
                <CardDescription>Set up real-time event notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="webhook-url">Webhook URL</Label>
                  <Input
                    id="webhook-url"
                    placeholder="https://your-app.com/webhooks/fees"
                    value="https://school.com/webhooks/fees"
                  />
                </div>
                <div>
                  <Label htmlFor="webhook-events">Events to Subscribe</Label>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center space-x-2">
                      <Switch defaultChecked />
                      <Label>Payment Processed</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch defaultChecked />
                      <Label>Fee Structure Updated</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch />
                      <Label>Student Enrolled</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch defaultChecked />
                      <Label>Payment Failed</Label>
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="webhook-secret">Webhook Secret</Label>
                  <Input
                    id="webhook-secret"
                    type="password"
                    placeholder="Enter webhook secret"
                  />
                </div>
                <Button className="w-full">
                  <Zap className="mr-2 h-4 w-4" />
                  Save Webhook Configuration
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Webhook Activity</CardTitle>
                <CardDescription>Recent webhook deliveries and status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="text-sm font-medium">Payment Processed</p>
                        <p className="text-xs text-muted-foreground">2 minutes ago</p>
                      </div>
                    </div>
                    <Badge variant="default">200</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <div>
                        <p className="text-sm font-medium">Payment Failed</p>
                        <p className="text-xs text-muted-foreground">15 minutes ago</p>
                      </div>
                    </div>
                    <Badge variant="destructive">500</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="text-sm font-medium">Fee Structure Updated</p>
                        <p className="text-xs text-muted-foreground">1 hour ago</p>
                      </div>
                    </div>
                    <Badge variant="default">200</Badge>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full mt-4">
                  <Eye className="mr-2 h-4 w-4" />
                  View All Deliveries
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
