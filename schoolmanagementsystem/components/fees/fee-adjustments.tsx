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
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Percent,
  DollarSign,
  Gift,
  AlertCircle
} from "lucide-react"
import type { FeeDiscount } from "@/types/student"

export function FeeAdjustments() {
  const [activeTab, setActiveTab] = useState("discounts")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudent, setSelectedStudent] = useState("")

  // Mock data
  const mockDiscounts: FeeDiscount[] = [
    {
      id: "disc_001",
      studentId: "STU001",
      type: "scholarship",
      name: "Merit Scholarship",
      description: "Academic excellence scholarship for top performers",
      amount: 15000,
      percentage: 50,
      isPercentage: true,
      isActive: true,
      validFrom: new Date("2024-04-01"),
      validTo: new Date("2025-03-31"),
      applicableFeeTypes: ["tuition", "development"],
      reason: "Academic Excellence",
      approvedBy: "Principal",
      createdBy: "admin",
      createdAt: new Date("2024-04-01"),
      updatedAt: new Date("2024-04-01")
    },
    {
      id: "disc_002",
      studentId: "STU002",
      type: "financial_aid",
      name: "Financial Assistance",
      description: "Need-based financial assistance",
      amount: 8000,
      percentage: 0,
      isPercentage: false,
      isActive: true,
      validFrom: new Date("2024-04-01"),
      validTo: new Date("2025-03-31"),
      applicableFeeTypes: ["tuition"],
      reason: "Financial Hardship",
      approvedBy: "Finance Head",
      createdBy: "admin",
      createdAt: new Date("2024-04-15"),
      updatedAt: new Date("2024-04-15")
    }
  ]

  const mockStudents = [
    { id: "STU001", name: "Rahul Sharma", class: "10A", rollNumber: "001" },
    { id: "STU002", name: "Priya Patel", class: "9B", rollNumber: "002" },
    { id: "STU003", name: "Amit Kumar", class: "11C", rollNumber: "003" }
  ]

  const mockWaivers = [
    {
      id: "waiver_001",
      studentId: "STU001",
      type: "late_fee_waiver",
      amount: 500,
      reason: "Medical emergency",
      approvedBy: "Principal",
      status: "approved",
      createdAt: new Date("2024-08-15")
    },
    {
      id: "waiver_002", 
      studentId: "STU002",
      type: "penalty_waiver",
      amount: 200,
      reason: "System error in payment processing",
      approvedBy: "Finance Head",
      status: "pending",
      createdAt: new Date("2024-08-20")
    }
  ]

  const [adjustmentData, setAdjustmentData] = useState({
    type: "discount",
    studentId: "",
    name: "",
    description: "",
    amount: 0,
    percentage: 0,
    isPercentage: false,
    applicableFeeTypes: [] as string[],
    reason: "",
    validFrom: "",
    validTo: ""
  })

  const handleCreateAdjustment = () => {
    // In real app, call API to create adjustment
    console.log("Creating adjustment:", adjustmentData)
    setShowCreateDialog(false)
    resetForm()
  }

  const resetForm = () => {
    setAdjustmentData({
      type: "discount",
      studentId: "",
      name: "",
      description: "",
      amount: 0,
      percentage: 0,
      isPercentage: false,
      applicableFeeTypes: [],
      reason: "",
      validFrom: "",
      validTo: ""
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  const getDiscountTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      scholarship: "bg-green-100 text-green-800",
      financial_aid: "bg-blue-100 text-blue-800",
      sibling_discount: "bg-purple-100 text-purple-800",
      early_payment: "bg-yellow-100 text-yellow-800",
      staff_discount: "bg-orange-100 text-orange-800",
      other: "bg-gray-100 text-gray-800"
    }
    
    return (
      <Badge className={colors[type] || colors.other}>
        {type.replace('_', ' ').toUpperCase()}
      </Badge>
    )
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      approved: "default",
      pending: "secondary",
      rejected: "destructive",
      active: "default",
      inactive: "outline"
    }
    
    return (
      <Badge variant={variants[status] || "outline"}>
        {status.toUpperCase()}
      </Badge>
    )
  }

  const filteredDiscounts = mockDiscounts.filter(discount => {
    const student = mockStudents.find(s => s.id === discount.studentId)
    return student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           discount.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           discount.type.toLowerCase().includes(searchQuery.toLowerCase())
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fee Adjustments & Discounts</h1>
          <p className="text-muted-foreground">Manage discounts, scholarships, and fee waivers</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Adjustment
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by student name, discount name, or type"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="scholarship">Scholarship</SelectItem>
                <SelectItem value="financial_aid">Financial Aid</SelectItem>
                <SelectItem value="sibling_discount">Sibling Discount</SelectItem>
                <SelectItem value="early_payment">Early Payment</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="discounts">
            <Percent className="mr-2 h-4 w-4" />
            Discounts & Scholarships
          </TabsTrigger>
          <TabsTrigger value="waivers">
            <Gift className="mr-2 h-4 w-4" />
            Waivers
          </TabsTrigger>
          <TabsTrigger value="adjustments">
            <DollarSign className="mr-2 h-4 w-4" />
            Manual Adjustments
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discounts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Discounts & Scholarships</CardTitle>
              <CardDescription>Manage student discounts and scholarship programs</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Discount Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount/Percentage</TableHead>
                    <TableHead>Applicable Fees</TableHead>
                    <TableHead>Valid Period</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDiscounts.map((discount) => {
                    const student = mockStudents.find(s => s.id === discount.studentId)
                    return (
                      <TableRow key={discount.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{student?.name}</div>
                            <div className="text-sm text-muted-foreground">{student?.class}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{discount.name}</TableCell>
                        <TableCell>{getDiscountTypeBadge(discount.type)}</TableCell>
                        <TableCell>
                          {discount.isPercentage ? (
                            <span className="flex items-center">
                              <Percent className="h-4 w-4 mr-1" />
                              {discount.percentage}%
                            </span>
                          ) : (
                            formatCurrency(discount.amount)
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {discount.applicableFeeTypes.map((type) => (
                              <Badge key={type} variant="outline" className="text-xs">
                                {type}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{discount.validFrom.toLocaleDateString()}</div>
                            <div className="text-muted-foreground">to {discount.validTo.toLocaleDateString()}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(discount.isActive ? "active" : "inactive")}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2 className="h-3 w-3" />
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

        <TabsContent value="waivers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fee Waivers</CardTitle>
              <CardDescription>Manage fee waivers and penalty exemptions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Waiver Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Approved By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockWaivers.map((waiver) => {
                    const student = mockStudents.find(s => s.id === waiver.studentId)
                    return (
                      <TableRow key={waiver.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{student?.name}</div>
                            <div className="text-sm text-muted-foreground">{student?.class}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {waiver.type.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatCurrency(waiver.amount)}</TableCell>
                        <TableCell className="max-w-xs truncate">{waiver.reason}</TableCell>
                        <TableCell>{waiver.approvedBy}</TableCell>
                        <TableCell>{getStatusBadge(waiver.status)}</TableCell>
                        <TableCell>{waiver.createdAt.toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            {waiver.status === "pending" && (
                              <>
                                <Button size="sm" variant="outline">
                                  <CheckCircle className="h-3 w-3 text-green-600" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <XCircle className="h-3 w-3 text-red-600" />
                                </Button>
                              </>
                            )}
                            <Button size="sm" variant="outline">
                              <Edit className="h-3 w-3" />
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

        <TabsContent value="adjustments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Manual Fee Adjustments</CardTitle>
              <CardDescription>One-time fee adjustments and corrections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <DollarSign className="h-12 w-12 mx-auto mb-4" />
                <p>Manual adjustments will be displayed here</p>
                <p className="text-sm mt-2">Track one-time fee corrections and adjustments</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Adjustment Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Fee Adjustment</DialogTitle>
            <DialogDescription>
              Add a new discount, scholarship, or fee waiver
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="adjustment-type">Adjustment Type *</Label>
                <Select value={adjustmentData.type} onValueChange={(value) => setAdjustmentData({...adjustmentData, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="discount">Discount</SelectItem>
                    <SelectItem value="scholarship">Scholarship</SelectItem>
                    <SelectItem value="financial_aid">Financial Aid</SelectItem>
                    <SelectItem value="sibling_discount">Sibling Discount</SelectItem>
                    <SelectItem value="waiver">Fee Waiver</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="student-select">Student *</Label>
                <Select value={adjustmentData.studentId} onValueChange={(value) => setAdjustmentData({...adjustmentData, studentId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select student" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockStudents.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} - {student.class}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="adjustment-name">Name *</Label>
                <Input
                  id="adjustment-name"
                  value={adjustmentData.name}
                  onChange={(e) => setAdjustmentData({...adjustmentData, name: e.target.value})}
                  placeholder="e.g., Merit Scholarship"
                />
              </div>
              <div>
                <Label htmlFor="adjustment-reason">Reason *</Label>
                <Input
                  id="adjustment-reason"
                  value={adjustmentData.reason}
                  onChange={(e) => setAdjustmentData({...adjustmentData, reason: e.target.value})}
                  placeholder="e.g., Academic Excellence"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="adjustment-description">Description</Label>
              <Textarea
                id="adjustment-description"
                value={adjustmentData.description}
                onChange={(e) => setAdjustmentData({...adjustmentData, description: e.target.value})}
                placeholder="Detailed description of the adjustment"
                rows={3}
              />
            </div>

            {/* Amount Configuration */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="fixed-amount"
                    name="amount-type"
                    checked={!adjustmentData.isPercentage}
                    onChange={() => setAdjustmentData({...adjustmentData, isPercentage: false})}
                  />
                  <Label htmlFor="fixed-amount">Fixed Amount</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="percentage-amount"
                    name="amount-type"
                    checked={adjustmentData.isPercentage}
                    onChange={() => setAdjustmentData({...adjustmentData, isPercentage: true})}
                  />
                  <Label htmlFor="percentage-amount">Percentage</Label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {adjustmentData.isPercentage ? (
                  <div>
                    <Label htmlFor="percentage-value">Percentage *</Label>
                    <Input
                      id="percentage-value"
                      type="number"
                      value={adjustmentData.percentage}
                      onChange={(e) => setAdjustmentData({...adjustmentData, percentage: parseFloat(e.target.value) || 0})}
                      placeholder="0"
                      min="0"
                      max="100"
                    />
                  </div>
                ) : (
                  <div>
                    <Label htmlFor="fixed-amount-value">Amount *</Label>
                    <Input
                      id="fixed-amount-value"
                      type="number"
                      value={adjustmentData.amount}
                      onChange={(e) => setAdjustmentData({...adjustmentData, amount: parseFloat(e.target.value) || 0})}
                      placeholder="0"
                      min="0"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Applicable Fee Types */}
            <div>
              <Label>Applicable Fee Types</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {["tuition", "transport", "hostel", "library", "lab", "sports", "exam", "development", "other"].map((feeType) => (
                  <div key={feeType} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`fee-${feeType}`}
                      checked={adjustmentData.applicableFeeTypes.includes(feeType)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setAdjustmentData({
                            ...adjustmentData, 
                            applicableFeeTypes: [...adjustmentData.applicableFeeTypes, feeType]
                          })
                        } else {
                          setAdjustmentData({
                            ...adjustmentData, 
                            applicableFeeTypes: adjustmentData.applicableFeeTypes.filter(t => t !== feeType)
                          })
                        }
                      }}
                    />
                    <Label htmlFor={`fee-${feeType}`} className="text-sm capitalize">
                      {feeType}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Validity Period */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="valid-from">Valid From *</Label>
                <Input
                  id="valid-from"
                  type="date"
                  value={adjustmentData.validFrom}
                  onChange={(e) => setAdjustmentData({...adjustmentData, validFrom: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="valid-to">Valid To *</Label>
                <Input
                  id="valid-to"
                  type="date"
                  value={adjustmentData.validTo}
                  onChange={(e) => setAdjustmentData({...adjustmentData, validTo: e.target.value})}
                />
              </div>
            </div>

            {/* Validation Alert */}
            {adjustmentData.isPercentage && adjustmentData.percentage > 100 && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Percentage cannot exceed 100%
                </AlertDescription>
              </Alert>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreateAdjustment}
              disabled={
                !adjustmentData.name || 
                !adjustmentData.studentId || 
                !adjustmentData.reason ||
                !adjustmentData.validFrom ||
                !adjustmentData.validTo ||
                (adjustmentData.isPercentage ? adjustmentData.percentage <= 0 : adjustmentData.amount <= 0) ||
                adjustmentData.applicableFeeTypes.length === 0
              }
            >
              Create Adjustment
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
