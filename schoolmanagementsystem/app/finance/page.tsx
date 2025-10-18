"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Calendar,
  DollarSign,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Send,
  Eye,
  Edit,
  Plus,
  Filter,
} from "lucide-react"

// Mock data for finance workspace
const feeCategories = [
  { id: 1, name: "Tuition Fee", amount: 5000, frequency: "Monthly", rules: ["Late Fee: 5% after 10 days"] },
  { id: 2, name: "Transport Fee", amount: 1200, frequency: "Monthly", rules: ["Sibling Discount: 10%"] },
  { id: 3, name: "Library Fee", amount: 500, frequency: "Annual", rules: ["Scholarship: 50% for merit students"] },
  { id: 4, name: "Lab Fee", amount: 800, frequency: "Semester", rules: ["Proration: Monthly basis"] },
]

const receivables = [
  {
    id: 1,
    student: "John Smith",
    class: "10-A",
    amount: 15000,
    overdue: 5000,
    status: "defaulter",
    lastContact: "2024-01-15",
    promiseToPay: "2024-01-25",
    notes: "Parent promised payment by month end",
  },
  {
    id: 2,
    student: "Sarah Johnson",
    class: "9-B",
    amount: 12000,
    overdue: 2000,
    status: "partial",
    lastContact: "2024-01-20",
    promiseToPay: null,
    notes: "Paid 10k, remaining 2k pending",
  },
  {
    id: 3,
    student: "Mike Wilson",
    class: "11-C",
    amount: 18000,
    overdue: 0,
    status: "current",
    lastContact: "2024-01-10",
    promiseToPay: null,
    notes: "Regular payer, no issues",
  },
]

const reconciliationData = [
  {
    id: 1,
    invoice: "INV-2024-001",
    amount: 5000,
    payment: 5000,
    status: "matched",
    date: "2024-01-15",
    student: "John Smith",
    notes: "",
  },
  {
    id: 2,
    invoice: "INV-2024-002",
    amount: 3000,
    payment: 2800,
    status: "partial",
    date: "2024-01-16",
    student: "Sarah Johnson",
    notes: "200 discount applied",
  },
  {
    id: 3,
    invoice: "INV-2024-003",
    amount: 4500,
    payment: 0,
    status: "unpaid",
    date: "2024-01-17",
    student: "Mike Wilson",
    notes: "Payment pending",
  },
  {
    id: 4,
    invoice: "INV-2024-004",
    amount: 2000,
    payment: 2200,
    status: "overpaid",
    date: "2024-01-18",
    student: "Emma Davis",
    notes: "Advance payment for next month",
  },
]

export default function FinancePage() {
  const [selectedTab, setSelectedTab] = useState("planner")
  const [selectedReceivable, setSelectedReceivable] = useState(null)
  const [auditPanelOpen, setAuditPanelOpen] = useState(false)
  const [auditData, setAuditData] = useState(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "defaulter":
        return "destructive"
      case "partial":
        return "secondary"
      case "current":
        return "default"
      case "matched":
        return "default"
      case "unpaid":
        return "destructive"
      case "overpaid":
        return "secondary"
      default:
        return "default"
    }
  }

  const openAuditPanel = (data: any) => {
    setAuditData(data)
    setAuditPanelOpen(true)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Finance Workspace</h1>
            <p className="text-muted-foreground">Comprehensive financial management and planning</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Transaction
            </Button>
          </div>
        </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="planner">Fee Planner</TabsTrigger>
          <TabsTrigger value="receivables">Receivables</TabsTrigger>
          <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
          <TabsTrigger value="statements">Statements</TabsTrigger>
        </TabsList>

        <TabsContent value="planner" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Categories</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{feeCategories.length}</div>
                <p className="text-xs text-muted-foreground">Active fee structures</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹2,45,000</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Rules</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">Automated fee rules</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">Require review</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Fee Categories & Rules</CardTitle>
              <CardDescription>Manage fee structures, rules, and automated calculations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input placeholder="Search categories..." className="max-w-sm" />
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Rules</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeCategories.map((category) => (
                      <TableRow key={category.id}>
                        <TableCell className="font-medium">{category.name}</TableCell>
                        <TableCell>₹{category.amount.toLocaleString()}</TableCell>
                        <TableCell>{category.frequency}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {category.rules.map((rule, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {rule}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => openAuditPanel(category)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="receivables" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Receivables</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹45,000</div>
                <p className="text-xs text-muted-foreground">Across all students</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Defaulters</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Require immediate attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Promise to Pay</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Commitments received</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Follow-ups Due</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">This week</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Receivables Board</CardTitle>
              <CardDescription>Track outstanding payments and follow-up activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input placeholder="Search students..." className="max-w-sm" />
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="defaulter">Defaulters</SelectItem>
                      <SelectItem value="partial">Partial Payment</SelectItem>
                      <SelectItem value="current">Current</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Send className="h-4 w-4 mr-2" />
                    Bulk Reminders
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Total Amount</TableHead>
                      <TableHead>Overdue</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Contact</TableHead>
                      <TableHead>Promise to Pay</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {receivables.map((receivable) => (
                      <TableRow key={receivable.id}>
                        <TableCell className="font-medium">{receivable.student}</TableCell>
                        <TableCell>{receivable.class}</TableCell>
                        <TableCell>₹{receivable.amount.toLocaleString()}</TableCell>
                        <TableCell className={receivable.overdue > 0 ? "text-red-600" : ""}>
                          ₹{receivable.overdue.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(receivable.status)}>{receivable.status}</Badge>
                        </TableCell>
                        <TableCell>{receivable.lastContact}</TableCell>
                        <TableCell>{receivable.promiseToPay || "-"}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => openAuditPanel(receivable)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Send className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reconciliation" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Matched</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Perfect matches</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Partial</CardTitle>
                <Clock className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Require attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Unpaid</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Outstanding invoices</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Overpaid</CardTitle>
                <DollarSign className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Advance payments</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Payment Reconciliation</CardTitle>
              <CardDescription>Match payments with invoices and resolve discrepancies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Input placeholder="Search invoices..." className="max-w-sm" />
                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="matched">Matched</SelectItem>
                      <SelectItem value="partial">Partial</SelectItem>
                      <SelectItem value="unpaid">Unpaid</SelectItem>
                      <SelectItem value="overpaid">Overpaid</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Invoice Amount</TableHead>
                      <TableHead>Payment Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reconciliationData.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.invoice}</TableCell>
                        <TableCell>{item.student}</TableCell>
                        <TableCell>₹{item.amount.toLocaleString()}</TableCell>
                        <TableCell>₹{item.payment.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(item.status)}>{item.status}</Badge>
                        </TableCell>
                        <TableCell>{item.date}</TableCell>
                        <TableCell>{item.notes || "-"}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => openAuditPanel(item)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="statements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Statement Generator</CardTitle>
              <CardDescription>
                Generate and export financial statements for students, guardians, or classes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="statement-type">Statement Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select statement type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Individual Student</SelectItem>
                        <SelectItem value="guardian">Guardian (All Children)</SelectItem>
                        <SelectItem value="class">Class Summary</SelectItem>
                        <SelectItem value="bulk">Bulk Export</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date-range">Date Range</Label>
                    <div className="flex gap-2">
                      <Input type="date" placeholder="From date" />
                      <Input type="date" placeholder="To date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="format">Export Format</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Generate Statement
                  </Button>
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium">Recent Statements</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Class 10-A Statement</p>
                        <p className="text-sm text-muted-foreground">Generated on Jan 20, 2024</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">John Smith Statement</p>
                        <p className="text-sm text-muted-foreground">Generated on Jan 18, 2024</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Audit Side Panel */}
      <Dialog open={auditPanelOpen} onOpenChange={setAuditPanelOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Audit Trail</DialogTitle>
            <DialogDescription>Detailed information and transaction history</DialogDescription>
          </DialogHeader>
          {auditData && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-sm font-medium">Record Details</Label>
                  <div className="mt-2 space-y-2">
                    {Object.entries(auditData).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-sm text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, " $1")}
                        </span>
                        <span className="text-sm font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Activity Log</Label>
                  <ScrollArea className="h-48 mt-2">
                    <div className="space-y-2">
                      <div className="p-2 border rounded text-sm">
                        <p className="font-medium">Record Created</p>
                        <p className="text-muted-foreground">Jan 15, 2024 at 10:30 AM by Admin</p>
                      </div>
                      <div className="p-2 border rounded text-sm">
                        <p className="font-medium">Status Updated</p>
                        <p className="text-muted-foreground">Jan 18, 2024 at 2:15 PM by Finance Team</p>
                      </div>
                      <div className="p-2 border rounded text-sm">
                        <p className="font-medium">Payment Received</p>
                        <p className="text-muted-foreground">Jan 20, 2024 at 11:45 AM by System</p>
                      </div>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      </div>
    </AdminLayout>
  )
}
