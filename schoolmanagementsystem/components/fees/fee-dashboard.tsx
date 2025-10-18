"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Receipt, 
  Calendar,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Eye,
  CreditCard
} from "lucide-react"
import type { StudentFeeAccount, PaymentRecord, FeeStructure } from "@/types/student"

interface FeeDashboardProps {
  studentId?: string
  showStudentSelector?: boolean
  defaultTab?: string
}

export function FeeDashboard({ studentId, showStudentSelector = true, defaultTab = "overview" }: FeeDashboardProps) {
  const [selectedStudent, setSelectedStudent] = useState<string>(studentId || "")
  const [feeAccount, setFeeAccount] = useState<StudentFeeAccount | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [selectedFeeStructure, setSelectedFeeStructure] = useState<FeeStructure | null>(null)

  // Mock data for demonstration
  const mockFeeAccount: StudentFeeAccount = {
    id: "fee-001",
    studentId: "STU001",
    academicYear: "2024-25",
    totalFeeAssigned: 50000,
    totalFeePaid: 30000,
    totalPendingAmount: 20000,
    totalOverdueAmount: 5000,
    feeStructures: [
      {
        id: "fs-001",
        category: "Tuition Fee",
        amount: 25000,
        dueDate: new Date("2024-12-31"),
        isOptional: false,
        description: "Annual tuition fee",
        academicYear: "2024-25",
        grade: "10",
        isRecurring: false,
        discountEligible: true,
        taxApplicable: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: "admin",
        isActive: true
      },
      {
        id: "fs-002",
        category: "Transport Fee",
        amount: 15000,
        dueDate: new Date("2024-11-30"),
        isOptional: true,
        description: "Annual transport fee",
        academicYear: "2024-25",
        grade: "10",
        isRecurring: false,
        frequency: "annual",
        lateFeeAmount: 750,
        lateFeeGracePeriod: 7,
        discountEligible: false,
        taxApplicable: true,
        taxPercentage: 18,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: "admin",
        isActive: true
      }
    ],
    paymentHistory: [
      {
        id: "pay-001",
        studentId: "STU001",
        feeStructureId: "fs-001",
        amount: 15000,
        paymentDate: new Date("2024-08-15"),
        paymentMethod: "online",
        transactionId: "TXN123456",
        receiptNumber: "RCP001234",
        description: "Partial tuition fee payment",
        status: "completed",
        paidBy: "John Doe Sr.",
        collectedBy: "admin",
        netAmount: 15000,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ],
    scholarships: [],
    discounts: [],
    lateFees: [],
    status: "overdue",
    lastPaymentDate: new Date("2024-08-15"),
    nextDueDate: new Date("2024-11-30"),
    createdAt: new Date(),
    updatedAt: new Date()
  }

  useEffect(() => {
    if (selectedStudent) {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setFeeAccount(mockFeeAccount)
        setLoading(false)
      }, 1000)
    }
  }, [selectedStudent])

  const handlePayment = (feeStructure: FeeStructure) => {
    setSelectedFeeStructure(feeStructure)
    setShowPaymentDialog(true)
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      current: "default",
      overdue: "destructive",
      paid: "secondary",
      waived: "outline"
    }
    return <Badge variant={variants[status] || "default"}>{status.toUpperCase()}</Badge>
  }

  const getPaymentStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      completed: "secondary",
      pending: "outline",
      failed: "destructive",
      refunded: "default"
    }
    return <Badge variant={variants[status] || "default"}>{status.toUpperCase()}</Badge>
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  const calculatePaidAmount = (feeStructureId: string) => {
    if (!feeAccount) return 0
    return feeAccount.paymentHistory
      .filter(payment => payment.feeStructureId === feeStructureId && payment.status === "completed")
      .reduce((sum, payment) => sum + payment.amount, 0)
  }

  const calculatePendingAmount = (feeStructure: FeeStructure) => {
    const paidAmount = calculatePaidAmount(feeStructure.id)
    return feeStructure.amount - paidAmount
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fee Management</h1>
          <p className="text-muted-foreground">Manage student fees, payments, and financial records</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Payment
          </Button>
        </div>
      </div>

      {/* Student Selector */}
      {showStudentSelector && (
        <Card>
          <CardHeader>
            <CardTitle>Select Student</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <div className="flex-1">
                <Label htmlFor="student-search">Search Student</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="student-search"
                    placeholder="Search by name, ID, or class"
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="w-48">
                <Label htmlFor="class-filter">Filter by Class</Label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Classes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    <SelectItem value="10">Class 10</SelectItem>
                    <SelectItem value="11">Class 11</SelectItem>
                    <SelectItem value="12">Class 12</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => setSelectedStudent("STU001")}>
                Load Student
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Fee Overview Cards */}
      {feeAccount && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Fee Assigned</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(feeAccount.totalFeeAssigned)}</div>
              <p className="text-xs text-muted-foreground">For academic year {feeAccount.academicYear}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Amount Paid</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(feeAccount.totalFeePaid)}</div>
              <p className="text-xs text-muted-foreground">
                {((feeAccount.totalFeePaid / feeAccount.totalFeeAssigned) * 100).toFixed(1)}% paid
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Amount</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{formatCurrency(feeAccount.totalPendingAmount)}</div>
              <p className="text-xs text-muted-foreground">Due by {feeAccount.nextDueDate?.toLocaleDateString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{formatCurrency(feeAccount.totalOverdueAmount)}</div>
              <p className="text-xs text-muted-foreground">Requires immediate attention</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content Tabs */}
      {feeAccount && (
        <Tabs defaultValue={defaultTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="fee-structure">Fee Structure</TabsTrigger>
            <TabsTrigger value="payment-history">Payment History</TabsTrigger>
            <TabsTrigger value="adjustments">Adjustments</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="fee-structure" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Fee Structure</CardTitle>
                <CardDescription>Current fee breakdown and payment status</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Total Amount</TableHead>
                      <TableHead>Paid Amount</TableHead>
                      <TableHead>Pending Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeAccount.feeStructures.map((feeStructure) => {
                      const paidAmount = calculatePaidAmount(feeStructure.id)
                      const pendingAmount = calculatePendingAmount(feeStructure)
                      const isOverdue = new Date() > feeStructure.dueDate && pendingAmount > 0
                      
                      return (
                        <TableRow key={feeStructure.id}>
                          <TableCell className="font-medium">{feeStructure.category}</TableCell>
                          <TableCell>{formatCurrency(feeStructure.amount)}</TableCell>
                          <TableCell className="text-green-600">{formatCurrency(paidAmount)}</TableCell>
                          <TableCell className={pendingAmount > 0 ? "text-orange-600" : "text-green-600"}>
                            {formatCurrency(pendingAmount)}
                          </TableCell>
                          <TableCell>{feeStructure.dueDate.toLocaleDateString()}</TableCell>
                          <TableCell>
                            {pendingAmount === 0 ? (
                              <Badge variant="secondary">PAID</Badge>
                            ) : isOverdue ? (
                              <Badge variant="destructive">OVERDUE</Badge>
                            ) : (
                              <Badge variant="outline">PENDING</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {pendingAmount > 0 && (
                                <Button
                                  size="sm"
                                  onClick={() => handlePayment(feeStructure)}
                                >
                                  <CreditCard className="mr-1 h-3 w-3" />
                                  Pay
                                </Button>
                              )}
                              <Button size="sm" variant="outline">
                                <Eye className="mr-1 h-3 w-3" />
                                View
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment-history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>All payment transactions for this student</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Receipt No.</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Collected By</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeAccount.paymentHistory.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">{payment.receiptNumber}</TableCell>
                        <TableCell>{payment.paymentDate.toLocaleDateString()}</TableCell>
                        <TableCell>{formatCurrency(payment.amount)}</TableCell>
                        <TableCell className="capitalize">{payment.paymentMethod}</TableCell>
                        <TableCell>
                          {feeAccount.feeStructures.find(fs => fs.id === payment.feeStructureId)?.category || "N/A"}
                        </TableCell>
                        <TableCell>{getPaymentStatusBadge(payment.status)}</TableCell>
                        <TableCell>{payment.collectedBy}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Receipt className="mr-1 h-3 w-3" />
                              Receipt
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="mr-1 h-3 w-3" />
                              Details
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

          <TabsContent value="adjustments" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Fee Adjustments</CardTitle>
                <CardDescription>Discounts, waivers, and additional charges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold">Applied Adjustments</h4>
                    <Button size="sm">
                      <Plus className="mr-1 h-3 w-3" />
                      Add Adjustment
                    </Button>
                  </div>
                  
                  {feeAccount.discounts.length === 0 && feeAccount.scholarships.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No adjustments applied</p>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Type</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Applied Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {/* Render discounts and scholarships */}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Fee Reports</CardTitle>
                <CardDescription>Generate and download fee-related reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Receipt className="h-6 w-6 mb-2" />
                    Fee Statement
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Download className="h-6 w-6 mb-2" />
                    Payment History
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <TrendingUp className="h-6 w-6 mb-2" />
                    Outstanding Report
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Calendar className="h-6 w-6 mb-2" />
                    Due Date Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
            <DialogDescription>
              Record a new payment for {selectedFeeStructure?.category}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="payment-amount">Payment Amount</Label>
              <Input
                id="payment-amount"
                type="number"
                placeholder="Enter amount"
                defaultValue={selectedFeeStructure ? calculatePendingAmount(selectedFeeStructure) : 0}
              />
            </div>
            <div>
              <Label htmlFor="payment-method">Payment Method</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="cheque">Cheque</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="paid-by">Paid By</Label>
              <Input id="paid-by" placeholder="Parent/Guardian name" />
            </div>
            <div>
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea id="remarks" placeholder="Additional notes" />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowPaymentDialog(false)}>
                Record Payment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
