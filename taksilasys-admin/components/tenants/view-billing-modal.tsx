"use client"

import React, { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  CreditCard, 
  DollarSign, 
  Calendar, 
  Download, 
  Loader2, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"
import type { School } from "@/lib/backend-api"

interface Invoice {
  id: string
  number: string
  amount: number
  currency: string
  status: 'paid' | 'pending' | 'overdue' | 'failed'
  dueDate: string
  paidDate?: string
  createdAt: string
  items: Array<{
    description: string
    amount: number
  }>
}

interface Payment {
  id: string
  amount: number
  currency: string
  method: string
  status: 'succeeded' | 'pending' | 'failed'
  createdAt: string
  invoiceId?: string
}

interface BillingInfo {
  subscription: {
    plan: string
    status: string
    nextBillingDate: string
    amount: number
    currency: string
  }
  paymentMethod?: {
    type: string
    last4: string
    brand: string
    expiry: string
  }
  billingAddress?: {
    name: string
    email: string
    address: string
    city: string
    country: string
  }
}

interface ViewBillingModalProps {
  school: School | null
  isOpen: boolean
  onClose: () => void
}

const statusColors = {
  paid: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  overdue: "bg-red-100 text-red-800",
  failed: "bg-red-100 text-red-800",
  succeeded: "bg-green-100 text-green-800"
}

const statusIcons = {
  paid: CheckCircle,
  pending: Clock,
  overdue: XCircle,
  failed: XCircle,
  succeeded: CheckCircle
}

export const ViewBillingModal: React.FC<ViewBillingModalProps> = ({
  school,
  isOpen,
  onClose
}) => {
  const [billingInfo, setBillingInfo] = useState<BillingInfo | null>(null)
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  const { toast } = useToast()

  useEffect(() => {
    if (school && isOpen) {
      fetchBillingData()
    }
  }, [school, isOpen])

  const fetchBillingData = async () => {
    setLoading(true)
    try {
      // This would be replaced with actual API calls
      // const billingResponse = await backendApi.getSubscription(school.tenantId)
      // const invoicesResponse = await backendApi.getInvoices(school.tenantId)
      // const paymentsResponse = await backendApi.getPayments(school.tenantId)
      
      // Mock data for demonstration
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock billing info
      const mockBillingInfo: BillingInfo = {
        subscription: {
          plan: school?.subscription.plan || 'basic',
          status: school?.subscription.status || 'active',
          nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          amount: school?.subscription.plan === 'premium' ? 399 : school?.subscription.plan === 'standard' ? 199 : 99,
          currency: 'USD'
        },
        paymentMethod: {
          type: 'card',
          last4: '4242',
          brand: 'visa',
          expiry: '12/25'
        },
        billingAddress: {
          name: school?.displayName || '',
          email: school?.contactInfo.email || '',
          address: school?.contactInfo.address || '',
          city: 'City',
          country: 'Country'
        }
      }

      // Mock invoices
      const mockInvoices: Invoice[] = [
        {
          id: '1',
          number: 'INV-001',
          amount: mockBillingInfo.subscription.amount,
          currency: 'USD',
          status: 'paid',
          dueDate: new Date().toISOString(),
          paidDate: new Date().toISOString(),
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          items: [
            {
              description: `${mockBillingInfo.subscription.plan.toUpperCase()} Plan - Monthly`,
              amount: mockBillingInfo.subscription.amount
            }
          ]
        },
        {
          id: '2',
          number: 'INV-002',
          amount: mockBillingInfo.subscription.amount,
          currency: 'USD',
          status: 'pending',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString(),
          items: [
            {
              description: `${mockBillingInfo.subscription.plan.toUpperCase()} Plan - Monthly`,
              amount: mockBillingInfo.subscription.amount
            }
          ]
        }
      ]

      // Mock payments
      const mockPayments: Payment[] = [
        {
          id: '1',
          amount: mockBillingInfo.subscription.amount,
          currency: 'USD',
          method: 'card',
          status: 'succeeded',
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          invoiceId: '1'
        }
      ]

      setBillingInfo(mockBillingInfo)
      setInvoices(mockInvoices)
      setPayments(mockPayments)

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch billing information",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const downloadInvoice = async (invoiceId: string) => {
    try {
      // This would make an actual API call to download the invoice
      toast({
        title: "Success",
        description: "Invoice download started"
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to download invoice",
        variant: "destructive"
      })
    }
  }

  if (!school) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Billing & Payments - {school.displayName}
          </DialogTitle>
          <DialogDescription>
            View billing information, invoices, and payment history for {school.displayName}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="p-8 text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p>Loading billing information...</p>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Subscription Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {billingInfo?.subscription.plan.toUpperCase()}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(billingInfo?.subscription.amount || 0)} / month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge className={statusColors[billingInfo?.subscription.status as keyof typeof statusColors]}>
                      {billingInfo?.subscription.status}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      Active subscription
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Next Billing</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      <Calendar className="h-4 w-4 inline mr-2" />
                      {billingInfo?.subscription.nextBillingDate ? 
                        formatDate(billingInfo.subscription.nextBillingDate) : 'N/A'
                      }
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Auto-renewal
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Method */}
              {billingInfo?.paymentMethod && (
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <CreditCard className="h-8 w-8" />
                      <div>
                        <p className="font-medium">
                          {billingInfo.paymentMethod.brand.toUpperCase()} ending in {billingInfo.paymentMethod.last4}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Expires {billingInfo.paymentMethod.expiry}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Billing Address */}
              {billingInfo?.billingAddress && (
                <Card>
                  <CardHeader>
                    <CardTitle>Billing Address</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      <p>{billingInfo.billingAddress.name}</p>
                      <p>{billingInfo.billingAddress.email}</p>
                      <p>{billingInfo.billingAddress.address}</p>
                      <p>{billingInfo.billingAddress.city}, {billingInfo.billingAddress.country}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="invoices" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Invoices</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoices.map((invoice) => {
                        const StatusIcon = statusIcons[invoice.status as keyof typeof statusIcons]
                        return (
                          <TableRow key={invoice.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium">{invoice.number}</div>
                                <div className="text-sm text-muted-foreground">
                                  {formatDate(invoice.createdAt)}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              {formatCurrency(invoice.amount, invoice.currency)}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <StatusIcon className="h-4 w-4" />
                                <Badge className={statusColors[invoice.status]}>
                                  {invoice.status}
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              {formatDate(invoice.dueDate)}
                            </TableCell>
                            <TableCell>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => downloadInvoice(invoice.id)}
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Download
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

            <TabsContent value="payments" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Invoice</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payments.map((payment) => {
                        const StatusIcon = statusIcons[payment.status as keyof typeof statusIcons]
                        return (
                          <TableRow key={payment.id}>
                            <TableCell>
                              {formatDate(payment.createdAt)}
                            </TableCell>
                            <TableCell>
                              {formatCurrency(payment.amount, payment.currency)}
                            </TableCell>
                            <TableCell className="capitalize">
                              {payment.method}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <StatusIcon className="h-4 w-4" />
                                <Badge className={statusColors[payment.status]}>
                                  {payment.status}
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              {payment.invoiceId ? `INV-${payment.invoiceId.padStart(3, '0')}` : '-'}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  )
}