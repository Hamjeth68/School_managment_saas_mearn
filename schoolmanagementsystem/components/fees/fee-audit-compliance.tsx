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
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  Shield, 
  FileText, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Eye,
  Download,
  Search,
  Filter,
  Calendar,
  User,
  Activity,
  Lock,
  Unlock,
  Flag,
  Archive,
  RefreshCw,
  Settings
} from "lucide-react"

interface AuditLog {
  id: string
  timestamp: Date
  userId: string
  userName: string
  userRole: string
  action: string
  entityType: "student" | "payment" | "fee_structure" | "discount" | "template"
  entityId: string
  details: Record<string, any>
  ipAddress: string
  userAgent: string
  status: "success" | "failed" | "warning"
  riskLevel: "low" | "medium" | "high" | "critical"
}

interface ComplianceRule {
  id: string
  name: string
  description: string
  category: "financial" | "privacy" | "security" | "operational"
  severity: "low" | "medium" | "high" | "critical"
  isActive: boolean
  lastChecked: Date
  status: "compliant" | "non_compliant" | "warning" | "unknown"
  violations: number
  autoRemediation: boolean
}

interface SecurityAlert {
  id: string
  type: "suspicious_activity" | "data_breach" | "unauthorized_access" | "policy_violation"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  timestamp: Date
  status: "open" | "investigating" | "resolved" | "false_positive"
  assignedTo?: string
  affectedEntities: string[]
}

export function FeeAuditCompliance() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("last_30_days")
  const [selectedUser, setSelectedUser] = useState("all")
  const [selectedAction, setSelectedAction] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Mock audit data
  const auditLogs: AuditLog[] = [
    {
      id: "audit_001",
      timestamp: new Date("2024-08-29T10:30:00"),
      userId: "user_001",
      userName: "John Smith",
      userRole: "accountant",
      action: "payment_processed",
      entityType: "payment",
      entityId: "pay_12345",
      details: { amount: 15000, studentId: "STU001", method: "online" },
      ipAddress: "192.168.1.100",
      userAgent: "Mozilla/5.0...",
      status: "success",
      riskLevel: "low"
    },
    {
      id: "audit_002",
      timestamp: new Date("2024-08-29T09:15:00"),
      userId: "user_002",
      userName: "Admin User",
      userRole: "admin",
      action: "fee_structure_modified",
      entityType: "fee_structure",
      entityId: "fee_67890",
      details: { oldAmount: 12000, newAmount: 15000, reason: "inflation_adjustment" },
      ipAddress: "192.168.1.101",
      userAgent: "Mozilla/5.0...",
      status: "success",
      riskLevel: "medium"
    },
    {
      id: "audit_003",
      timestamp: new Date("2024-08-29T08:45:00"),
      userId: "user_003",
      userName: "Jane Doe",
      userRole: "staff",
      action: "unauthorized_access_attempt",
      entityType: "student",
      entityId: "STU002",
      details: { attemptedAction: "view_financial_data", deniedReason: "insufficient_permissions" },
      ipAddress: "192.168.1.102",
      userAgent: "Mozilla/5.0...",
      status: "failed",
      riskLevel: "high"
    }
  ]

  const complianceRules: ComplianceRule[] = [
    {
      id: "rule_001",
      name: "Payment Data Encryption",
      description: "All payment data must be encrypted at rest and in transit",
      category: "security",
      severity: "critical",
      isActive: true,
      lastChecked: new Date("2024-08-29T06:00:00"),
      status: "compliant",
      violations: 0,
      autoRemediation: true
    },
    {
      id: "rule_002",
      name: "Fee Change Approval",
      description: "All fee structure changes must be approved by authorized personnel",
      category: "operational",
      severity: "high",
      isActive: true,
      lastChecked: new Date("2024-08-29T06:00:00"),
      status: "compliant",
      violations: 0,
      autoRemediation: false
    },
    {
      id: "rule_003",
      name: "Student Data Privacy",
      description: "Access to student financial data must be logged and justified",
      category: "privacy",
      severity: "high",
      isActive: true,
      lastChecked: new Date("2024-08-29T06:00:00"),
      status: "warning",
      violations: 2,
      autoRemediation: false
    },
    {
      id: "rule_004",
      name: "Payment Reconciliation",
      description: "All payments must be reconciled within 24 hours",
      category: "financial",
      severity: "medium",
      isActive: true,
      lastChecked: new Date("2024-08-29T06:00:00"),
      status: "non_compliant",
      violations: 5,
      autoRemediation: true
    }
  ]

  const securityAlerts: SecurityAlert[] = [
    {
      id: "alert_001",
      type: "suspicious_activity",
      severity: "high",
      title: "Multiple Failed Login Attempts",
      description: "User attempted to access fee management system 10 times with wrong credentials",
      timestamp: new Date("2024-08-29T11:00:00"),
      status: "investigating",
      assignedTo: "security_team",
      affectedEntities: ["user_account_123"]
    },
    {
      id: "alert_002",
      type: "policy_violation",
      severity: "medium",
      title: "Unauthorized Fee Modification Attempt",
      description: "Staff member attempted to modify fee structure without proper authorization",
      timestamp: new Date("2024-08-29T09:30:00"),
      status: "resolved",
      assignedTo: "compliance_officer",
      affectedEntities: ["fee_structure_456", "user_789"]
    }
  ]

  const complianceStats = {
    overallScore: 87.5,
    criticalIssues: 1,
    highPriorityIssues: 3,
    mediumPriorityIssues: 8,
    lowPriorityIssues: 15,
    resolvedThisMonth: 42,
    averageResolutionTime: 4.2
  }

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString()
  }

  const getRiskBadge = (risk: string) => {
    const variants: Record<string, any> = {
      low: "outline",
      medium: "secondary",
      high: "destructive",
      critical: "destructive"
    }
    const colors: Record<string, string> = {
      low: "text-green-600",
      medium: "text-yellow-600",
      high: "text-orange-600",
      critical: "text-red-600"
    }
    return <Badge variant={variants[risk]} className={colors[risk]}>{risk.toUpperCase()}</Badge>
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      success: "default",
      failed: "destructive",
      warning: "secondary",
      compliant: "default",
      non_compliant: "destructive",
      open: "destructive",
      investigating: "secondary",
      resolved: "default",
      false_positive: "outline"
    }
    return <Badge variant={variants[status]}>{status.replace('_', ' ').toUpperCase()}</Badge>
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case "payment_processed": return <CheckCircle className="h-4 w-4 text-green-600" />
      case "fee_structure_modified": return <FileText className="h-4 w-4 text-blue-600" />
      case "unauthorized_access_attempt": return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "login": return <User className="h-4 w-4 text-gray-600" />
      case "logout": return <User className="h-4 w-4 text-gray-600" />
      default: return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredAuditLogs = auditLogs.filter(log => {
    const matchesSearch = searchQuery === "" || 
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entityId.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesUser = selectedUser === "all" || log.userId === selectedUser
    const matchesAction = selectedAction === "all" || log.action === selectedAction
    
    return matchesSearch && matchesUser && matchesAction
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Shield className="mr-3 h-8 w-8 text-blue-600" />
            Fee Audit & Compliance
          </h1>
          <p className="text-muted-foreground">Comprehensive audit trails and compliance monitoring</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Audit Log
          </Button>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Compliance Settings
          </Button>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Run Compliance Check
          </Button>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Compliance Score</p>
                <p className="text-3xl font-bold">{complianceStats.overallScore}%</p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <Progress value={complianceStats.overallScore} className="mt-2" />
            <div className="text-xs text-green-600 mt-1">Good compliance</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Critical Issues</p>
                <p className="text-3xl font-bold text-red-600">{complianceStats.criticalIssues}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">Requires immediate attention</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Issues Resolved</p>
                <p className="text-3xl font-bold text-green-600">{complianceStats.resolvedThisMonth}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">This month</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Resolution Time</p>
                <p className="text-3xl font-bold">{complianceStats.averageResolutionTime}h</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-xs text-green-600 mt-2">-15% from last month</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="audit_log" className="space-y-4">
        <TabsList>
          <TabsTrigger value="audit_log">Audit Log</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Rules</TabsTrigger>
          <TabsTrigger value="security">Security Alerts</TabsTrigger>
          <TabsTrigger value="reports">Compliance Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="audit_log" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <Label htmlFor="search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search logs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="time-range">Time Range</Label>
                  <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last_24_hours">Last 24 Hours</SelectItem>
                      <SelectItem value="last_7_days">Last 7 Days</SelectItem>
                      <SelectItem value="last_30_days">Last 30 Days</SelectItem>
                      <SelectItem value="last_90_days">Last 90 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="user-filter">User</Label>
                  <Select value={selectedUser} onValueChange={setSelectedUser}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="user_001">John Smith</SelectItem>
                      <SelectItem value="user_002">Admin User</SelectItem>
                      <SelectItem value="user_003">Jane Doe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="action-filter">Action</Label>
                  <Select value={selectedAction} onValueChange={setSelectedAction}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Actions</SelectItem>
                      <SelectItem value="payment_processed">Payment Processed</SelectItem>
                      <SelectItem value="fee_structure_modified">Fee Modified</SelectItem>
                      <SelectItem value="unauthorized_access_attempt">Access Attempt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button className="w-full">
                    <Filter className="mr-2 h-4 w-4" />
                    Apply Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Log Table */}
          <Card>
            <CardHeader>
              <CardTitle>Audit Trail</CardTitle>
              <CardDescription>Detailed log of all fee management activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAuditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-sm">
                        {formatTimestamp(log.timestamp)}
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{log.userName}</div>
                          <div className="text-sm text-muted-foreground">{log.userRole}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getActionIcon(log.action)}
                          <span className="capitalize">{log.action.replace('_', ' ')}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{log.entityType}</div>
                          <div className="text-sm text-muted-foreground font-mono">{log.entityId}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(log.status)}</TableCell>
                      <TableCell>{getRiskBadge(log.riskLevel)}</TableCell>
                      <TableCell className="font-mono text-sm">{log.ipAddress}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Rules</CardTitle>
              <CardDescription>Monitor and manage compliance rules and violations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceRules.map((rule) => (
                  <div key={rule.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{rule.name}</h4>
                        {getStatusBadge(rule.status)}
                        <Badge variant="outline">{rule.category}</Badge>
                        {getRiskBadge(rule.severity)}
                      </div>
                      <div className="flex items-center space-x-2">
                        {rule.autoRemediation && (
                          <Badge variant="outline" className="text-green-600">
                            Auto-fix
                          </Badge>
                        )}
                        <Button size="sm" variant="outline">
                          <Settings className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">{rule.description}</p>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Last Checked:</span>
                        <div className="text-muted-foreground">
                          {formatTimestamp(rule.lastChecked)}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Violations:</span>
                        <div className={rule.violations > 0 ? "text-red-600" : "text-green-600"}>
                          {rule.violations}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>
                        <div className="capitalize">{rule.status.replace('_', ' ')}</div>
                      </div>
                      <div>
                        <span className="font-medium">Active:</span>
                        <div className={rule.isActive ? "text-green-600" : "text-red-600"}>
                          {rule.isActive ? "Yes" : "No"}
                        </div>
                      </div>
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
              <CardTitle>Security Alerts</CardTitle>
              <CardDescription>Monitor security incidents and policy violations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                        <h4 className="font-medium">{alert.title}</h4>
                        {getRiskBadge(alert.severity)}
                        <Badge variant="outline">{alert.type.replace('_', ' ')}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(alert.status)}
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Timestamp:</span>
                        <div className="text-muted-foreground">
                          {formatTimestamp(alert.timestamp)}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Assigned To:</span>
                        <div className="text-muted-foreground">
                          {alert.assignedTo || "Unassigned"}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Affected Entities:</span>
                        <div className="text-muted-foreground">
                          {alert.affectedEntities.length} entities
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Compliance Reports</CardTitle>
                <CardDescription>Generate compliance and audit reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  Monthly Compliance Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Shield className="mr-2 h-4 w-4" />
                  Security Audit Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Activity className="mr-2 h-4 w-4" />
                  User Activity Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Violation Summary Report
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Metrics</CardTitle>
                <CardDescription>Key compliance performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm">Rules Compliant</span>
                  <span className="text-sm font-medium">75%</span>
                </div>
                <Progress value={75} />
                
                <div className="flex justify-between">
                  <span className="text-sm">Security Score</span>
                  <span className="text-sm font-medium">92%</span>
                </div>
                <Progress value={92} />
                
                <div className="flex justify-between">
                  <span className="text-sm">Audit Coverage</span>
                  <span className="text-sm font-medium">88%</span>
                </div>
                <Progress value={88} />
                
                <div className="flex justify-between">
                  <span className="text-sm">Incident Response Time</span>
                  <span className="text-sm font-medium text-green-600">2.3 hours</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
