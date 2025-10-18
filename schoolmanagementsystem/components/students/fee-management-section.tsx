"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import {
  Plus,
  Trash2,
  Calculator,
  CreditCard,
  Receipt,
  Calendar as CalendarIcon,
  Info,
  DollarSign,
  Percent,
  AlertCircle,
} from "lucide-react";
import type { FeeStructure, Scholarship, PaymentRecord } from "@/types/student";

interface FeeManagementSectionProps {
  grade: string;
  academicYear: string;
  onFeeDataChange: (feeData: {
    totalFee: number;
    feeStructure: FeeStructure[];
    scholarships: Scholarship[];
    initialPayment?: PaymentRecord;
  }) => void;
  initialData?: {
    totalFee: number;
    feeStructure: FeeStructure[];
    scholarships: Scholarship[];
  };
}

interface FeeCategory {
  id: string;
  name: string;
  baseAmount: number;
  isOptional: boolean;
  description: string;
  taxApplicable: boolean;
  taxPercentage: number;
}

export function FeeManagementSection({
  grade,
  academicYear,
  onFeeDataChange,
  initialData,
}: FeeManagementSectionProps) {
  const [feeCategories, setFeeCategories] = useState<FeeCategory[]>([
    {
      id: "tuition",
      name: "Tuition Fee",
      baseAmount: 50000,
      isOptional: false,
      description: "Academic instruction fee",
      taxApplicable: false,
      taxPercentage: 0,
    },
    {
      id: "admission",
      name: "Admission Fee",
      baseAmount: 5000,
      isOptional: false,
      description: "One-time admission processing fee",
      taxApplicable: true,
      taxPercentage: 18,
    },
    {
      id: "development",
      name: "Development Fee",
      baseAmount: 10000,
      isOptional: false,
      description: "Infrastructure development",
      taxApplicable: true,
      taxPercentage: 18,
    },
    {
      id: "library",
      name: "Library Fee",
      baseAmount: 2000,
      isOptional: true,
      description: "Library access and books",
      taxApplicable: true,
      taxPercentage: 18,
    },
    {
      id: "sports",
      name: "Sports Fee",
      baseAmount: 3000,
      isOptional: true,
      description: "Sports facilities and equipment",
      taxApplicable: true,
      taxPercentage: 18,
    },
    {
      id: "transport",
      name: "Transport Fee",
      baseAmount: 15000,
      isOptional: true,
      description: "School bus transportation",
      taxApplicable: false,
      taxPercentage: 0,
    },
    {
      id: "hostel",
      name: "Hostel Fee",
      baseAmount: 80000,
      isOptional: true,
      description: "Accommodation and meals",
      taxApplicable: false,
      taxPercentage: 0,
    },
    {
      id: "exam",
      name: "Examination Fee",
      baseAmount: 1500,
      isOptional: false,
      description: "Examination and evaluation",
      taxApplicable: true,
      taxPercentage: 18,
    },
    {
      id: "lab",
      name: "Laboratory Fee",
      baseAmount: 5000,
      isOptional: true,
      description: "Science lab usage",
      taxApplicable: true,
      taxPercentage: 18,
    },
    {
      id: "computer",
      name: "Computer Fee",
      baseAmount: 4000,
      isOptional: true,
      description: "Computer lab and software",
      taxApplicable: true,
      taxPercentage: 18,
    },
  ]);

  const [selectedFees, setSelectedFees] = useState<string[]>(
    initialData?.feeStructure.map((f) => f.category) || [
      "tuition",
      "admission",
      "development",
      "exam",
    ]
  );
  const [customAmounts, setCustomAmounts] = useState<Record<string, number>>(
    {}
  );
  const [scholarships, setScholarships] = useState<Scholarship[]>(
    initialData?.scholarships || []
  );
  const [paymentPlan, setPaymentPlan] = useState<"full" | "installments">(
    "installments"
  );
  const [installmentCount, setInstallmentCount] = useState(3);
  const [initialPaymentAmount, setInitialPaymentAmount] = useState(0);
  const [initialPaymentMethod, setInitialPaymentMethod] = useState<
    "cash" | "card" | "bank_transfer" | "online" | "cheque" | "upi"
  >("cash");
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [discountReason, setDiscountReason] = useState("");

  // Calculate totals
  const calculateFeeBreakdown = () => {
    let subtotal = 0;
    let totalTax = 0;
    let scholarshipDiscount = 0;
    let manualDiscount = 0;

    const breakdown = selectedFees.map((feeId) => {
      const category = feeCategories.find((c) => c.id === feeId)!;
      const amount = customAmounts[feeId] || category.baseAmount;
      const taxAmount = category.taxApplicable
        ? (amount * category.taxPercentage) / 100
        : 0;
      const totalAmount = amount + taxAmount;

      subtotal += amount;
      totalTax += taxAmount;

      return {
        category: category.name,
        baseAmount: amount,
        taxAmount,
        totalAmount,
        taxApplicable: category.taxApplicable,
        taxPercentage: category.taxPercentage,
      };
    });

    // Apply scholarships
    scholarships.forEach((scholarship) => {
      if (scholarship.status === "active") {
        if (scholarship.percentage) {
          scholarshipDiscount += (subtotal * scholarship.percentage) / 100;
        } else {
          scholarshipDiscount += scholarship.amount;
        }
      }
    });

    // Apply manual discount
    if (discountPercentage > 0) {
      manualDiscount = (subtotal * discountPercentage) / 100;
    }

    const totalBeforeDiscount = subtotal + totalTax;
    const totalDiscount = scholarshipDiscount + manualDiscount;
    const finalTotal = Math.max(0, totalBeforeDiscount - totalDiscount);

    return {
      breakdown,
      subtotal,
      totalTax,
      scholarshipDiscount,
      manualDiscount,
      totalDiscount,
      totalBeforeDiscount,
      finalTotal,
    };
  };

  const feeBreakdown = calculateFeeBreakdown();

  // Generate fee structure
  const generateFeeStructure = (): FeeStructure[] => {
    return selectedFees.map((feeId) => {
      const category = feeCategories.find((c) => c.id === feeId)!;
      const amount = customAmounts[feeId] || category.baseAmount;
      const taxAmount = category.taxApplicable
        ? (amount * category.taxPercentage) / 100
        : 0;

      return {
        id: `${feeId}_${Date.now()}`,
        category: category.name,
        amount: amount + taxAmount,
        dueDate: new Date(new Date().getFullYear(), 3, 30), // Default to April 30
        isOptional: category.isOptional,
        description: category.description,
        academicYear,
        grade,
        isRecurring: false,
        discountEligible: true,
        taxApplicable: category.taxApplicable,
        taxPercentage: category.taxPercentage,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: "system",
        isActive: true,
      };
    });
  };

  // Update parent component when fee data changes
  useEffect(() => {
    const feeStructure = generateFeeStructure();
    const initialPayment =
      initialPaymentAmount > 0
        ? {
            id: `initial_${Date.now()}`,
            studentId: "", // Will be set when student is created
            feeStructureId: "initial",
            amount: initialPaymentAmount,
            paymentDate: new Date(),
            paymentMethod: initialPaymentMethod,
            receiptNumber: `RCP${Date.now()}`,
            description: "Initial payment during admission",
            status: "completed" as const,
            paidBy: "",
            collectedBy: "admission_officer",
            netAmount: initialPaymentAmount,
            createdAt: new Date(),
            updatedAt: new Date(),
          }
        : undefined;

    onFeeDataChange({
      totalFee: feeBreakdown.finalTotal,
      feeStructure,
      scholarships,
      initialPayment,
    });
  }, [
    selectedFees,
    customAmounts,
    scholarships,
    initialPaymentAmount,
    initialPaymentMethod,
    discountPercentage,
  ]);

  const addScholarship = () => {
    const newScholarship: Scholarship = {
      id: `scholarship_${Date.now()}`,
      name: "",
      amount: 0,
      percentage: 0,
      validFrom: new Date(),
      validTo: new Date(new Date().getFullYear() + 1, 11, 31),
      criteria: "",
      studentId: "",
      approvedBy: "",
      approvedAt: new Date(),
      status: "pending",
      applicableCategories: [],
      currentBeneficiaries: 0,
      renewalRequired: true,
      documents: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setScholarships([...scholarships, newScholarship]);
  };

  const updateScholarship = (
    index: number,
    field: keyof Scholarship,
    value: any
  ) => {
    const updated = [...scholarships];
    updated[index] = { ...updated[index], [field]: value };
    setScholarships(updated);
  };

  const removeScholarship = (index: number) => {
    setScholarships(scholarships.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Fee Structure Configuration
          </CardTitle>
          <CardDescription>
            Configure fee categories, amounts, and payment options for Grade{" "}
            {grade} - {academicYear}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="categories" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="categories">Fee Categories</TabsTrigger>
              <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
              <TabsTrigger value="payment">Payment Plan</TabsTrigger>
              <TabsTrigger value="summary">Summary</TabsTrigger>
            </TabsList>

            <TabsContent value="categories" className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    Select Applicable Fees
                  </h3>
                  <Badge variant="outline">
                    {selectedFees.length} categories selected
                  </Badge>
                </div>

                <div className="grid gap-3">
                  {feeCategories.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center space-x-3 p-3 border rounded-lg"
                    >
                      <Checkbox
                        id={category.id}
                        checked={selectedFees.includes(category.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedFees([...selectedFees, category.id]);
                          } else {
                            setSelectedFees(
                              selectedFees.filter((id) => id !== category.id)
                            );
                            const { [category.id]: removed, ...rest } =
                              customAmounts;
                            setCustomAmounts(rest);
                          }
                        }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label
                              htmlFor={category.id}
                              className="font-medium"
                            >
                              {category.name}
                              {category.isOptional && (
                                <Badge variant="secondary" className="ml-2">
                                  Optional
                                </Badge>
                              )}
                            </Label>
                            <p className="text-sm text-muted-foreground">
                              {category.description}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">
                              ₹
                              {(
                                customAmounts[category.id] ||
                                category.baseAmount
                              ).toLocaleString()}
                              {category.taxApplicable && (
                                <span className="text-sm text-muted-foreground ml-1">
                                  +{category.taxPercentage}% tax
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        {selectedFees.includes(category.id) && (
                          <div className="mt-2 flex items-center space-x-2">
                            <Label className="text-xs">Custom Amount:</Label>
                            <Input
                              type="number"
                              placeholder={category.baseAmount.toString()}
                              value={customAmounts[category.id] || ""}
                              onChange={(e) => {
                                const value =
                                  parseInt(e.target.value) ||
                                  category.baseAmount;
                                setCustomAmounts({
                                  ...customAmounts,
                                  [category.id]: value,
                                });
                              }}
                              className="w-32 h-8"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Manual Discount */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">
                      Additional Discount
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Discount Percentage</Label>
                        <div className="flex items-center space-x-2">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={discountPercentage}
                            onChange={(e) =>
                              setDiscountPercentage(Number(e.target.value))
                            }
                            placeholder="0"
                          />
                          <Percent className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Reason for Discount</Label>
                        <Input
                          value={discountReason}
                          onChange={(e) => setDiscountReason(e.target.value)}
                          placeholder="e.g., Sibling discount, Merit-based"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="scholarships" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                  Scholarships & Financial Aid
                </h3>
                <Button onClick={addScholarship} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Scholarship
                </Button>
              </div>

              {scholarships.length === 0 ? (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    No scholarships added. Click "Add Scholarship" to provide
                    financial assistance.
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  {scholarships.map((scholarship, index) => (
                    <Card key={scholarship.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="font-medium">
                            Scholarship #{index + 1}
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeScholarship(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Scholarship Name</Label>
                            <Input
                              value={scholarship.name}
                              onChange={(e) =>
                                updateScholarship(index, "name", e.target.value)
                              }
                              placeholder="e.g., Merit Scholarship"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Type</Label>
                            <Select
                              value={
                                scholarship.percentage ? "percentage" : "fixed"
                              }
                              onValueChange={(value) => {
                                if (value === "percentage") {
                                  updateScholarship(index, "amount", 0);
                                  updateScholarship(index, "percentage", 10);
                                } else {
                                  updateScholarship(
                                    index,
                                    "percentage",
                                    undefined
                                  );
                                  updateScholarship(index, "amount", 5000);
                                }
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="fixed">
                                  Fixed Amount
                                </SelectItem>
                                <SelectItem value="percentage">
                                  Percentage
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="space-y-2">
                            <Label>
                              {scholarship.percentage ? "Percentage" : "Amount"}
                            </Label>
                            <Input
                              type="number"
                              value={
                                scholarship.percentage || scholarship.amount
                              }
                              onChange={(e) => {
                                const value = Number(e.target.value);
                                if (scholarship.percentage) {
                                  updateScholarship(index, "percentage", value);
                                } else {
                                  updateScholarship(index, "amount", value);
                                }
                              }}
                              placeholder={
                                scholarship.percentage ? "10" : "5000"
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Status</Label>
                            <Select
                              value={scholarship.status}
                              onValueChange={(value) =>
                                updateScholarship(index, "status", value)
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="expired">Expired</SelectItem>
                                <SelectItem value="revoked">Revoked</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2">
                          <Label>Criteria/Description</Label>
                          <Input
                            value={scholarship.criteria}
                            onChange={(e) =>
                              updateScholarship(
                                index,
                                "criteria",
                                e.target.value
                              )
                            }
                            placeholder="e.g., Academic excellence, Financial need"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="payment" className="space-y-4">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Payment Plan</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Card
                      className={paymentPlan === "full" ? "border-primary" : ""}
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            id="full-payment"
                            name="payment-plan"
                            checked={paymentPlan === "full"}
                            onChange={() => setPaymentPlan("full")}
                          />
                          <Label htmlFor="full-payment" className="font-medium">
                            Full Payment
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Pay the entire fee amount at once
                        </p>
                      </CardContent>
                    </Card>

                    <Card
                      className={
                        paymentPlan === "installments" ? "border-primary" : ""
                      }
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            id="installment-payment"
                            name="payment-plan"
                            checked={paymentPlan === "installments"}
                            onChange={() => setPaymentPlan("installments")}
                          />
                          <Label
                            htmlFor="installment-payment"
                            className="font-medium"
                          >
                            Installment Plan
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Split payment into multiple installments
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {paymentPlan === "installments" && (
                  <Card>
                    <CardContent className="pt-4">
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Number of Installments</Label>
                            <Select
                              value={installmentCount.toString()}
                              onValueChange={(value) =>
                                setInstallmentCount(Number(value))
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="2">
                                  2 Installments
                                </SelectItem>
                                <SelectItem value="3">
                                  3 Installments
                                </SelectItem>
                                <SelectItem value="4">
                                  4 Installments
                                </SelectItem>
                                <SelectItem value="6">
                                  6 Installments
                                </SelectItem>
                                <SelectItem value="12">
                                  12 Installments
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Installment Amount</Label>
                            <div className="text-lg font-semibold">
                              ₹
                              {Math.ceil(
                                feeBreakdown.finalTotal / installmentCount
                              ).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">
                      Initial Payment (Optional)
                    </CardTitle>
                    <CardDescription>
                      Collect an initial payment during admission
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Amount</Label>
                        <Input
                          type="number"
                          value={initialPaymentAmount}
                          onChange={(e) =>
                            setInitialPaymentAmount(Number(e.target.value))
                          }
                          placeholder="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Payment Method</Label>
                        <Select
                          value={initialPaymentMethod}
                          onValueChange={(value: any) =>
                            setInitialPaymentMethod(value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cash">Cash</SelectItem>
                            <SelectItem value="card">Card</SelectItem>
                            <SelectItem value="bank_transfer">
                              Bank Transfer
                            </SelectItem>
                            <SelectItem value="online">
                              Online Payment
                            </SelectItem>
                            <SelectItem value="cheque">Cheque</SelectItem>
                            <SelectItem value="upi">UPI</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="summary" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Fee Calculation Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Fee Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Selected Fee Categories:</h4>
                    {feeBreakdown.breakdown.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center py-2 border-b"
                      >
                        <div>
                          <span className="font-medium">{item.category}</span>
                          {item.taxApplicable && (
                            <span className="text-sm text-muted-foreground ml-2">
                              (incl. {item.taxPercentage}% tax)
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            ₹{item.totalAmount.toLocaleString()}
                          </div>
                          {item.taxApplicable && (
                            <div className="text-xs text-muted-foreground">
                              Base: ₹{item.baseAmount.toLocaleString()} + Tax: ₹
                              {item.taxAmount.toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>₹{feeBreakdown.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Tax:</span>
                      <span>₹{feeBreakdown.totalTax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span>Total Before Discounts:</span>
                      <span>
                        ₹{feeBreakdown.totalBeforeDiscount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Discounts */}
                  {(feeBreakdown.scholarshipDiscount > 0 ||
                    feeBreakdown.manualDiscount > 0) && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        <h4 className="font-medium text-green-600">
                          Discounts Applied:
                        </h4>
                        {feeBreakdown.scholarshipDiscount > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>Scholarship Discount:</span>
                            <span>
                              -₹
                              {feeBreakdown.scholarshipDiscount.toLocaleString()}
                            </span>
                          </div>
                        )}
                        {feeBreakdown.manualDiscount > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>
                              Additional Discount ({discountPercentage}%):
                            </span>
                            <span>
                              -₹{feeBreakdown.manualDiscount.toLocaleString()}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between font-medium text-green-600">
                          <span>Total Discount:</span>
                          <span>
                            -₹{feeBreakdown.totalDiscount.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* Final Total */}
                  <div className="flex justify-between text-xl font-bold">
                    <span>Final Total:</span>
                    <span>₹{feeBreakdown.finalTotal.toLocaleString()}</span>
                  </div>

                  {/* Payment Plan Summary */}
                  {paymentPlan === "installments" && (
                    <Alert>
                      <CreditCard className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Payment Plan:</strong> {installmentCount}{" "}
                        installments of ₹
                        {Math.ceil(
                          feeBreakdown.finalTotal / installmentCount
                        ).toLocaleString()}{" "}
                        each
                        {initialPaymentAmount > 0 && (
                          <div className="mt-1">
                            <strong>Initial Payment:</strong> ₹
                            {initialPaymentAmount.toLocaleString()} via{" "}
                            {initialPaymentMethod}
                          </div>
                        )}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Scholarships Summary */}
                  {scholarships.filter((s) => s.status === "active").length >
                    0 && (
                    <Alert>
                      <Receipt className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Active Scholarships:</strong>
                        <ul className="mt-1 space-y-1">
                          {scholarships
                            .filter((s) => s.status === "active")
                            .map((scholarship, index) => (
                              <li key={index} className="text-sm">
                                • {scholarship.name}:{" "}
                                {scholarship.percentage
                                  ? `${scholarship.percentage}%`
                                  : `₹${scholarship.amount.toLocaleString()}`}
                              </li>
                            ))}
                        </ul>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
