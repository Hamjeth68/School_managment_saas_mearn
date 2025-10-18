"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  CreditCard, 
  Banknote, 
  Receipt, 
  CheckCircle, 
  AlertCircle,
  Search,
  Download,
  Eye,
  RefreshCw
} from "lucide-react"
import type { PaymentRecord, StudentFeeAccount } from "@/types/student"

interface PaymentProcessorProps {
  studentId?: string
  onPaymentComplete?: (payment: PaymentRecord) => void
}

export function PaymentProcessor({ studentId, onPaymentComplete }: PaymentProcessorProps) {
  const [selectedStudent, setSelectedStudent] = useState(studentId || "")
  const [feeAccount, setFeeAccount] = useState<StudentFeeAccount | null>(null)
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock data
  const mockStudents = [
    { id: "STU001", name: "Rahul Sharma", class: "10A", rollNumber: "001" },
    { id: "STU002", name: "Priya Patel", class: "9B", rollNumber: "002" },
    { id: "STU003", name: "Amit Kumar", class: "11C", rollNumber: "003" }
  ]

  const mockFeeAccount: StudentFeeAccount = {
    id: "acc-001",
    studentId: "STU001",
    academicYear: "2024-25",
    feeStructures: [
      {
        id: "fee-001",
        feeType: "Tuition Fee",
        amount: 25000,
        paidAmount: 15000,
        pendingAmount: 10000,
        dueDate: "2024-12-31",
        status: "partially_paid",
        installments: [
          { id: "inst-001", amount: 8333, dueDate: "2024-09-30", status: "paid", paidDate: "2024-09-25" },
          { id: "inst-002", amount: 8333, dueDate: "2024-12-31", status: "pending" },
          { id: "inst-003", amount: 8334, dueDate: "2025-03-31", status: "pending" }
        ]
      },
      {
        id: "fee-002",
        feeType: "Development Fee",
        amount: 5000,
        paidAmount: 0,
        pendingAmount: 5000,
        dueDate: "2024-11-30",
        status: "pending"
      }
    ],
    totalAmount: 30000,
    totalPaidAmount: 15000,
    totalPendingAmount: 15000,
    totalOverdueAmount: 0,
    paymentHistory: [
      {
        id: "pay-001",
        studentId: "STU001",
        amount: 15000,
        paymentMethod: "online",
        paymentDate: "2024-09-25",
        status: "completed",
        transactionId: "TXN123456789",
        receiptNumber: "RCP001",
        feeComponents: ["Tuition Fee - Installment 1"],
        remarks: "First installment payment"
      }
    ],
    discounts: [],
    lateFees: [],
    createdAt: new Date(),
    updatedAt: new Date()
  }

  const [paymentData, setPaymentData] = useState({
    amount: 0,
    paymentMethod: "online",
    transactionId: "",
    remarks: "",
    selectedFees: [] as string[]
  })

  const handleStudentSelect = (studentId: string) => {
    setSelectedStudent(studentId)
    // In real app, fetch fee account from API
    setFeeAccount(mockFeeAccount)
  }

  const handlePaymentSubmit = async () => {
    setProcessing(true)
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const newPayment: PaymentRecord = {
        id: `pay-${Date.now()}`,
        studentId: selectedStudent,
        amount: paymentData.amount,
        paymentMethod: paymentData.paymentMethod as any,
        paymentDate: new Date().toISOString(),
        status: "completed",
        transactionId: paymentData.transactionId || `TXN${Date.now()}`,
        receiptNumber: `RCP${Date.now()}`,
        feeComponents: paymentData.selectedFees,
        remarks: paymentData.remarks
      }

      onPaymentComplete?.(newPayment)
      setShowPaymentDialog(false)
      resetPaymentForm()
    } catch (error) {
      console.error("Payment processing failed:", error)
    } finally {
      setProcessing(false)
    }
  }

  const resetPaymentForm = () => {
    setPaymentData({
      amount: 0,
      paymentMethod: "online",
      transactionId: "",
      remarks: "",
      selectedFees: []
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any, color: string }> = {
      paid: { variant: "default", color: "text-green-600" },
      pending: { variant: "secondary", color: "text-yellow-600" },
      overdue: { variant: "destructive", color: "text-red-600" },
      partially_paid: { variant: "outline", color: "text-blue-600" }
    }
    
    return (
      <Badge variant={variants[status]?.variant || "outline"}>
        {status.replace('_', ' ').toUpperCase()}
      </Badge>
    )
  }

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNumber.includes(searchQuery) ||
    student.class.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payment Processor</h1>
          <p className="text-muted-foreground">Process fee payments and manage transactions</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Payments
          </Button>
          <Button>
            <Receipt className="mr-2 h-4 w-4" />
            Generate Receipt
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Student</CardTitle>
            <CardDescription>Search and select a student to process payment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, roll number, or class"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedStudent === student.id 
                      ? 'border-primary bg-primary/5' 
                      : 'hover:bg-muted/50'
                  }`}
                  onClick={() => handleStudentSelect(student.id)}
                >
                  <div className="font-medium">{student.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {student.class} • Roll: {student.rollNumber}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fee Account Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Fee Account</CardTitle>
            <CardDescription>Current fee status and pending amounts</CardDescription>
          </CardHeader>
          <CardContent>
            {!feeAccount ? (
              <div className="text-center py-8 text-muted-foreground">
                Select a student to view fee details
              </div>
            ) : (
              <div className="space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(feeAccount.totalAmount)}
                    </div>
                    <div className="text-sm text-blue-600">Total Fees</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(feeAccount.totalPaidAmount)}
                    </div>
                    <div className="text-sm text-green-600">Paid Amount</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">
                      {formatCurrency(feeAccount.totalPendingAmount)}
                    </div>
                    <div className="text-sm text-yellow-600">Pending Amount</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(feeAccount.totalOverdueAmount)}
                    </div>
                    <div className="text-sm text-red-600">Overdue Amount</div>
                  </div>
                </div>

                {/* Fee Structures */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">Fee Breakdown</h4>
                    <Button 
                      onClick={() => setShowPaymentDialog(true)}
                      disabled={feeAccount.totalPendingAmount === 0}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Make Payment
                    </Button>
                  </div>
                  
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Fee Type</TableHead>
                        <TableHead>Total Amount</TableHead>
                        <TableHead>Paid Amount</TableHead>
                        <TableHead>Pending Amount</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {feeAccount.feeStructures.map((fee) => (
                        <TableRow key={fee.id}>
                          <TableCell className="font-medium">{fee.feeType}</TableCell>
                          <TableCell>{formatCurrency(fee.amount)}</TableCell>
                          <TableCell>{formatCurrency(fee.paidAmount || 0)}</TableCell>
                          <TableCell>{formatCurrency(fee.pendingAmount || fee.amount)}</TableCell>
                          <TableCell>{new Date(fee.dueDate).toLocaleDateString()}</TableCell>
                          <TableCell>{getStatusBadge(fee.status)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Payment History */}
                <div>
                  <h4 className="font-semibold mb-4">Recent Payments</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {feeAccount.paymentHistory.map((payment) => (
                        <TableRow key={payment.id}>
                          <TableCell>{new Date(payment.paymentDate).toLocaleDateString()}</TableCell>
                          <TableCell>{formatCurrency(payment.amount)}</TableCell>
                          <TableCell className="capitalize">{payment.paymentMethod}</TableCell>
                          <TableCell className="font-mono text-sm">{payment.transactionId}</TableCell>
                          <TableCell>{getStatusBadge(payment.status)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Download className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Process Payment</DialogTitle>
            <DialogDescription>
              Enter payment details for the selected student
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Payment Amount */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="payment-amount">Payment Amount *</Label>
                <Input
                  id="payment-amount"
                  type="number"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({...paymentData, amount: parseFloat(e.target.value) || 0})}
                  placeholder="0.00"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Maximum: {formatCurrency(feeAccount?.totalPendingAmount || 0)}
                </p>
              </div>
              <div>
                <Label htmlFor="payment-method">Payment Method *</Label>
                <Select value={paymentData.paymentMethod} onValueChange={(value) => setPaymentData({...paymentData, paymentMethod: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="online">Online Payment</SelectItem>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="cheque">Cheque</SelectItem>
                    <SelectItem value="demand_draft">Demand Draft</SelectItem>
                    <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Transaction Details */}
            <div>
              <Label htmlFor="transaction-id">Transaction ID / Reference Number</Label>
              <Input
                id="transaction-id"
                value={paymentData.transactionId}
                onChange={(e) => setPaymentData({...paymentData, transactionId: e.target.value})}
                placeholder="Enter transaction ID or reference number"
              />
            </div>

            {/* Fee Allocation */}
            <div>
              <Label>Fee Allocation</Label>
              <div className="space-y-2 mt-2 max-h-40 overflow-y-auto border rounded-lg p-3">
                {feeAccount?.feeStructures.filter(fee => fee.pendingAmount && fee.pendingAmount > 0).map((fee) => (
                  <div key={fee.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`fee-${fee.id}`}
                        checked={paymentData.selectedFees.includes(fee.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setPaymentData({
                              ...paymentData, 
                              selectedFees: [...paymentData.selectedFees, fee.id]
                            })
                          } else {
                            setPaymentData({
                              ...paymentData, 
                              selectedFees: paymentData.selectedFees.filter(id => id !== fee.id)
                            })
                          }
                        }}
                      />
                      <Label htmlFor={`fee-${fee.id}`} className="text-sm">
                        {fee.feeType}
                      </Label>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatCurrency(fee.pendingAmount || 0)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Remarks */}
            <div>
              <Label htmlFor="payment-remarks">Remarks</Label>
              <Textarea
                id="payment-remarks"
                value={paymentData.remarks}
                onChange={(e) => setPaymentData({...paymentData, remarks: e.target.value})}
                placeholder="Additional notes or remarks"
                rows={3}
              />
            </div>

            {/* Validation Alert */}
            {paymentData.amount > (feeAccount?.totalPendingAmount || 0) && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Payment amount cannot exceed pending amount of {formatCurrency(feeAccount?.totalPendingAmount || 0)}
                </AlertDescription>
              </Alert>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handlePaymentSubmit}
              disabled={
                processing || 
                paymentData.amount <= 0 || 
                paymentData.amount > (feeAccount?.totalPendingAmount || 0) ||
                paymentData.selectedFees.length === 0
              }
            >
              {processing ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Process Payment
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
