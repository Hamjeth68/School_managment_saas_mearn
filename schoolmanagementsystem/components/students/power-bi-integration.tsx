"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { 
  BarChart3, Globe, RefreshCw, Share, Settings, Download, 
  CheckCircle, AlertCircle, Clock, Database, Zap, Shield,
  Eye, Filter, Calendar, TrendingUp, Users, Target
} from "lucide-react"
import { cn } from "@/lib/utils"

interface PowerBIReport {
  id: string
  name: string
  description: string
  category: string
  lastUpdated: string
  status: 'active' | 'inactive' | 'error'
  embedUrl: string
  datasetId: string
}

interface PowerBIConfig {
  workspaceId: string
  clientId: string
  tenantId: string
  isConnected: boolean
  lastSync: string
  autoRefresh: boolean
  refreshInterval: number
}

export function PowerBIIntegration() {
  const [config, setConfig] = useState<PowerBIConfig>({
    workspaceId: "",
    clientId: "",
    tenantId: "",
    isConnected: false,
    lastSync: "",
    autoRefresh: true,
    refreshInterval: 15
  })
  
  const [selectedReport, setSelectedReport] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected')

  const mockReports: PowerBIReport[] = [
    {
      id: "rpt_001",
      name: "Student Performance Dashboard",
      description: "Comprehensive academic performance metrics and trends",
      category: "Academic",
      lastUpdated: "2024-03-16T10:30:00Z",
      status: "active",
      embedUrl: "https://app.powerbi.com/reportEmbed?reportId=rpt_001",
      datasetId: "ds_academic"
    },
    {
      id: "rpt_002", 
      name: "Attendance Analytics",
      description: "Real-time attendance tracking and pattern analysis",
      category: "Attendance",
      lastUpdated: "2024-03-16T09:15:00Z",
      status: "active",
      embedUrl: "https://app.powerbi.com/reportEmbed?reportId=rpt_002",
      datasetId: "ds_attendance"
    },
    {
      id: "rpt_003",
      name: "Financial Analytics",
      description: "Fee collection, revenue trends, and financial forecasting",
      category: "Finance",
      lastUpdated: "2024-03-15T16:45:00Z", 
      status: "active",
      embedUrl: "https://app.powerbi.com/reportEmbed?reportId=rpt_003",
      datasetId: "ds_finance"
    },
    {
      id: "rpt_004",
      name: "Predictive Analytics",
      description: "AI-powered student risk assessment and intervention recommendations",
      category: "AI/ML",
      lastUpdated: "2024-03-16T08:20:00Z",
      status: "active", 
      embedUrl: "https://app.powerbi.com/reportEmbed?reportId=rpt_004",
      datasetId: "ds_predictive"
    }
  ]

  const handleConnect = async () => {
    setIsLoading(true)
    setConnectionStatus('connecting')
    
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setConfig(prev => ({
      ...prev,
      isConnected: true,
      lastSync: new Date().toISOString()
    }))
    setConnectionStatus('connected')
    setIsLoading(false)
  }

  const handleDisconnect = () => {
    setConfig(prev => ({
      ...prev,
      isConnected: false,
      lastSync: ""
    }))
    setConnectionStatus('disconnected')
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setConfig(prev => ({
      ...prev,
      lastSync: new Date().toISOString()
    }))
    setIsLoading(false)
  }

  const ReportEmbed = ({ report }: { report: PowerBIReport }) => (
    <Card className="h-[600px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              {report.name}
            </CardTitle>
            <CardDescription>{report.description}</CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant={report.status === 'active' ? 'default' : 'secondary'}>
              {report.status}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
              Refresh
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-[500px]">
        <div className="h-full bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg border-2 border-blue-200 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-blue-800 mb-2">{report.name}</h3>
            <p className="text-blue-600 mb-4">Interactive Power BI report embedded</p>
            <div className="flex gap-2 justify-center">
              <Badge className="bg-green-100 text-green-800">Live Data</Badge>
              <Badge className="bg-blue-100 text-blue-800">Auto-Refresh</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            Power BI Integration
          </h1>
          <p className="text-muted-foreground">Advanced business intelligence and data visualization</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-3 h-3 rounded-full",
              connectionStatus === 'connected' && "bg-green-500 animate-pulse",
              connectionStatus === 'connecting' && "bg-yellow-500 animate-pulse", 
              connectionStatus === 'disconnected' && "bg-gray-400",
              connectionStatus === 'error' && "bg-red-500"
            )} />
            <span className="text-sm font-medium">
              {connectionStatus === 'connected' && "Connected"}
              {connectionStatus === 'connecting' && "Connecting..."}
              {connectionStatus === 'disconnected' && "Disconnected"}
              {connectionStatus === 'error' && "Connection Error"}
            </span>
          </div>
          
          {config.isConnected && (
            <Badge variant="secondary">
              Last sync: {new Date(config.lastSync).toLocaleTimeString()}
            </Badge>
          )}
        </div>
      </div>

      <Tabs defaultValue="reports" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
          <TabsTrigger value="datasets">Data Sources</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-6">
          {config.isConnected ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Available Reports</h2>
                <div className="flex gap-2">
                  <Select value={selectedReport} onValueChange={setSelectedReport}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Select a report" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockReports.map((report) => (
                        <SelectItem key={report.id} value={report.id}>
                          {report.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {selectedReport ? (
                <ReportEmbed report={mockReports.find(r => r.id === selectedReport)!} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockReports.map((report) => (
                    <Card key={report.id} className="cursor-pointer hover:shadow-lg transition-shadow" 
                          onClick={() => setSelectedReport(report.id)}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{report.name}</CardTitle>
                          <Badge variant={report.status === 'active' ? 'default' : 'secondary'}>
                            {report.status}
                          </Badge>
                        </div>
                        <CardDescription>{report.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Category: {report.category}</span>
                          <span>Updated: {new Date(report.lastUpdated).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Connect to Power BI</h3>
                  <p className="text-gray-500 mb-4">Configure your Power BI connection to view reports</p>
                  <Button onClick={() => window.location.hash = '#configuration'}>
                    Configure Connection
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="configuration" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Power BI Configuration</CardTitle>
              <CardDescription>Configure your Power BI workspace and authentication settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="workspace-id">Workspace ID</Label>
                    <Input 
                      id="workspace-id" 
                      placeholder="Enter your Power BI Workspace ID"
                      value={config.workspaceId}
                      onChange={(e) => setConfig(prev => ({ ...prev, workspaceId: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="client-id">Client ID (App ID)</Label>
                    <Input 
                      id="client-id" 
                      placeholder="Enter your Azure App Client ID"
                      value={config.clientId}
                      onChange={(e) => setConfig(prev => ({ ...prev, clientId: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="tenant-id">Tenant ID</Label>
                    <Input 
                      id="tenant-id" 
                      placeholder="Enter your Azure Tenant ID"
                      value={config.tenantId}
                      onChange={(e) => setConfig(prev => ({ ...prev, tenantId: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="auto-refresh">Auto Refresh</Label>
                    <Switch 
                      id="auto-refresh"
                      checked={config.autoRefresh}
                      onCheckedChange={(checked) => setConfig(prev => ({ ...prev, autoRefresh: checked }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="refresh-interval">Refresh Interval (minutes)</Label>
                    <Select 
                      value={config.refreshInterval.toString()} 
                      onValueChange={(value) => setConfig(prev => ({ ...prev, refreshInterval: parseInt(value) }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    {config.isConnected ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span className="font-medium">Connected to Power BI</span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={handleRefresh} disabled={isLoading}>
                            <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
                            Refresh Data
                          </Button>
                          <Button variant="destructive" onClick={handleDisconnect}>
                            Disconnect
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button 
                        onClick={handleConnect} 
                        disabled={isLoading || !config.workspaceId || !config.clientId}
                        className="w-full"
                      >
                        {isLoading ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Connecting...
                          </>
                        ) : (
                          <>
                            <Globe className="h-4 w-4 mr-2" />
                            Connect to Power BI
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="datasets" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Data Sources
              </CardTitle>
              <CardDescription>Manage data connections and refresh schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Student Database", status: "connected", lastRefresh: "2 minutes ago", records: "1,247" },
                  { name: "Attendance System", status: "connected", lastRefresh: "5 minutes ago", records: "45,892" },
                  { name: "Fee Management", status: "connected", lastRefresh: "1 hour ago", records: "8,234" },
                  { name: "Academic Records", status: "syncing", lastRefresh: "Syncing...", records: "12,456" }
                ].map((source, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-3 h-3 rounded-full",
                        source.status === 'connected' && "bg-green-500",
                        source.status === 'syncing' && "bg-yellow-500 animate-pulse",
                        source.status === 'error' && "bg-red-500"
                      )} />
                      <div>
                        <p className="font-medium">{source.name}</p>
                        <p className="text-sm text-muted-foreground">{source.records} records</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{source.status}</p>
                      <p className="text-xs text-muted-foreground">{source.lastRefresh}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Permissions
              </CardTitle>
              <CardDescription>Manage access controls and security settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Access Controls</h4>
                    <div className="space-y-3">
                      {[
                        { role: "Admin", access: "Full Access", users: 3 },
                        { role: "Principal", access: "Read/Write", users: 1 },
                        { role: "Teacher", access: "Read Only", users: 45 },
                        { role: "Parent", access: "Limited", users: 892 }
                      ].map((permission, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded">
                          <div>
                            <p className="font-medium">{permission.role}</p>
                            <p className="text-sm text-muted-foreground">{permission.access}</p>
                          </div>
                          <Badge variant="secondary">{permission.users} users</Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Security Features</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Row-level Security</span>
                        <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Data Encryption</span>
                        <Badge className="bg-green-100 text-green-800">AES-256</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Audit Logging</span>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Multi-factor Auth</span>
                        <Badge className="bg-green-100 text-green-800">Required</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
