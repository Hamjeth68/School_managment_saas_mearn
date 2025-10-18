"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  CreditCard,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Clock,
  Download,
  Search,
  Eye,
  Send,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Calendar,
  Building2,
  FileText,
  Wallet
} from "lucide-react"
import { toast } from "sonner"
import { formatDate, formatCurrency, getStatusColor } from "@/lib/utils"
import { apiClient, type DashboardKPIs, handleApiError } from "@/lib/api-client"

interface Invoice {
  id: string
  invoiceNumber: string
  tenantId: string
  tenantName: string
  amount: number
  status: 'paid' | 'pending' | 'overdue' | 'failed' | 'cancelled'
  dueDate: string
  paidDate?: string
  plan: string
  billingPeriod: string
  createdAt: string
}

interface PaymentMethod {
  id: string
  type: 'card' | 'bank' | 'wallet'
  last4: string
  brand: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
}

interface Subscription {
  id: string
  tenantId: string
  tenantName: string
  plan: 'basic' | 'standard' | 'premium'
  status: 'active' | 'cancelled' | 'past_due' | 'trialing'
  currentPeriodStart: string
  currentPeriodEnd: string
  amount: number
  nextBillingDate: string
}

const mockInvoices: Invoice[] = [
  {
    id: 'inv_1',
    invoiceNumber: 'INV-2024-001',
    tenantId: 'tenant_1',
    tenantName: 'Greenwood High School',
    amount: 9900, // $99.00
    status: 'paid',
    dueDate: '2024-01-15',
    paidDate: '2024-01-12',
    plan: 'Standard',
    billingPeriod: 'Monthly',
    createdAt: '2024-01-01'
  },
  {
    id: 'inv_2',
    invoiceNumber: 'INV-2024-002',
    tenantId: 'tenant_2',
    tenantName: 'Riverside Academy',
    amount: 19900, // $199.00
    status: 'pending',
    dueDate: '2024-01-20',
    plan: 'Premium',
    billingPeriod: 'Monthly',
    createdAt: '2024-01-05'
  },
  {
    id: 'inv_3',
    invoiceNumber: 'INV-2024-003',
    tenantId: 'tenant_3',
    tenantName: 'Oakmont Elementary',
    amount: 4900, // $49.00
    status: 'overdue',
    dueDate: '2024-01-10',
    plan: 'Basic',
    billingPeriod: 'Monthly',
    createdAt: '2024-12-28'
  }
]

const mockSubscriptions: Subscription[] = [
  {
    id: 'sub_1',
    tenantId: 'tenant_1',
    tenantName: 'Greenwood High School',
    plan: 'standard',
    status: 'active',
    currentPeriodStart: '2024-01-01',
    currentPeriodEnd: '2024-02-01',
    amount: 9900,
    nextBillingDate: '2024-02-01'
  },
  {
    id: 'sub_2',
    tenantId: 'tenant_2',
    tenantName: 'Riverside Academy',
    plan: 'premium',
    status: 'active',
    currentPeriodStart: '2024-01-05',
    currentPeriodEnd: '2024-02-05',
    amount: 19900,
    nextBillingDate: '2024-02-05'
  },
  {
    id: 'sub_3',
    tenantId: 'tenant_3',
    tenantName: 'Oakmont Elementary',
    plan: 'basic',
    status: 'past_due',
    currentPeriodStart: '2023-12-28',
    currentPeriodEnd: '2024-01-28',
    amount: 4900,
    nextBillingDate: '2024-01-28'
  }
]

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(false)
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null)
  const [subscriptionPlans, setSubscriptionPlans] = useState<any[]>([])

  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions)

  useEffect(() => {
    loadBillingData()
  }, [])

  const loadBillingData = async () => {
    try {
      setLoading(true)
      
      // Load dashboard KPIs for billing metrics
      const kpisResponse = await apiClient.getDashboardKPIs()
      if (kpisResponse.success && kpisResponse.data) {
        setKpis(kpisResponse.data)
      }
      
      // Load subscription plans
      const plansResponse = await apiClient.getSubscriptionPlans()
      if (plansResponse.success && plansResponse.data) {
        setSubscriptionPlans(plansResponse.data.plans)
      }
      
      // TODO: Load actual invoices and subscriptions from API
      // For now, using mock data with fallback
      
    } catch (error) {
      console.error('Error loading billing data:', error)
      toast.error(handleApiError(error))
    } finally {
      setLoading(false)
    }
  }

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      paid: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      overdue: { color: 'bg-red-100 text-red-800', icon: AlertCircle },
      failed: { color: 'bg-red-100 text-red-800', icon: AlertCircle },
      cancelled: { color: 'bg-gray-100 text-gray-800', icon: AlertCircle }
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon

    return (
      <Badge className={config.color}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const getSubscriptionStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      cancelled: { color: 'bg-gray-100 text-gray-800', icon: AlertCircle },
      past_due: { color: 'bg-red-100 text-red-800', icon: AlertCircle },
      trialing: { color: 'bg-blue-100 text-blue-800', icon: Clock }
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active
    const Icon = config.icon

    return (
      <Badge className={config.color}>
        <Icon className="w-3 h-3 mr-1" />
        {status === 'past_due' ? 'Past Due' : status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const handleInvoiceAction = async (action: string, invoice: Invoice) => {
    try {
      if (action === 'Send Reminder') {
        // TODO: Implement send reminder API call
        toast.success(`Reminder sent for invoice ${invoice.invoiceNumber}`)
      } else if (action === 'Download') {
        // TODO: Implement download invoice API call
        toast.success(`Invoice ${invoice.invoiceNumber} downloaded`)
      } else {
        toast.success(`${action} applied to invoice ${invoice.invoiceNumber}`)
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const handleSubscriptionAction = async (action: string, subscription: Subscription) => {
    try {
      if (action === 'Change Plan') {
        // TODO: Implement plan change via apiClient.updateSubscription()
        toast.success(`Plan change initiated for ${subscription.tenantName}`)
      } else if (action === 'View Details') {
        // TODO: Navigate to subscription details or open modal
        toast.success(`Viewing details for ${subscription.tenantName} subscription`)
      } else {
        toast.success(`${action} applied to ${subscription.tenantName} subscription`)
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const exportData = () => {
    toast.success('Billing data exported successfully')
    // TODO: Implement actual export
  }

  // Calculate totals - use real KPI data when available
  const totalRevenue = kpis ? kpis.mrr * 1000 : invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0)
  const pendingAmount = invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0)
  const overdueAmount = invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0)
  const activeSubscriptions = kpis ? kpis.activeSchools : subscriptions.filter(sub => sub.status === 'active').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing & Subscriptions</h1>
          <p className="text-muted-foreground">
            Manage subscriptions, payments, and billing across all tenants
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportData}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <span className="h-4 w-4 text-muted-foreground">₹</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              +{kpis?.monthlyGrowthRate || 12.5}% from last month
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSubscriptions}</div>
            <p className="text-xs text-muted-foreground">+{kpis?.newSchoolsLast30Days || 3} new this month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(pendingAmount)}</div>
            <p className="text-xs text-muted-foreground">{invoices.filter(inv => inv.status === 'pending').length} invoices</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatCurrency(overdueAmount)}</div>
            <p className="text-xs text-muted-foreground">{invoices.filter(inv => inv.status === 'overdue').length} overdue invoices</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="payments">Payment Methods</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Recent Invoices */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>Latest billing activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {invoices.slice(0, 5).map(invoice => (
                    <div key={invoice.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{invoice.invoiceNumber}</p>
                        <p className="text-sm text-muted-foreground">{invoice.tenantName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(invoice.amount)}</p>
                        {getStatusBadge(invoice.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Subscription Status */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription Status</CardTitle>
                <CardDescription>Active subscriptions by plan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['basic', 'standard', 'premium'].map(plan => {
                    const count = subscriptions.filter(sub => sub.plan === plan && sub.status === 'active').length
                    const revenue = subscriptions
                      .filter(sub => sub.plan === plan && sub.status === 'active')
                      .reduce((sum, sub) => sum + sub.amount, 0)
                    
                    return (
                      <div key={plan} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium capitalize">{plan} Plan</p>
                          <p className="text-sm text-muted-foreground">{count} active subscriptions</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(revenue)}</p>
                          <p className="text-sm text-muted-foreground">monthly</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Invoices</CardTitle>
                  <CardDescription>Manage invoices and payment status</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    <Input
                      placeholder="Search invoices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>School</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map(invoice => (
                    <TableRow key={invoice.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{invoice.invoiceNumber}</p>
                          <p className="text-sm text-muted-foreground">{invoice.plan} - {invoice.billingPeriod}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          {invoice.tenantName}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(invoice.amount)}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(invoice.status)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(invoice.dueDate)}
                        {invoice.paidDate && (
                          <p className="text-xs text-green-600">Paid: {formatDate(invoice.paidDate)}</p>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleInvoiceAction('View', invoice)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleInvoiceAction('Download', invoice)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          {invoice.status === 'pending' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleInvoiceAction('Send Reminder', invoice)}
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscriptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Subscriptions</CardTitle>
              <CardDescription>Manage subscription plans and billing cycles</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>School</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Next Billing</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subscriptions.map(subscription => (
                    <TableRow key={subscription.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          {subscription.tenantName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {subscription.plan}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {getSubscriptionStatusBadge(subscription.status)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(subscription.amount)}
                        <p className="text-xs text-muted-foreground">per month</p>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(subscription.nextBillingDate)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSubscriptionAction('View Details', subscription)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSubscriptionAction('Change Plan', subscription)}
                          >
                            <RefreshCw className="h-4 w-4" />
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

        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Manage payment processing and methods</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Stripe Integration</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Wallet className="h-4 w-4" />
                          <span className="text-sm">Connected</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Processing Volume</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
                      <p className="text-xs text-muted-foreground">This month</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Transaction Fee</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">2.9%</div>
                      <p className="text-xs text-muted-foreground">+ 30¢ per transaction</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="text-center py-8">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Advanced payment method management will be available soon
                  </p>
                  <Button variant="outline">
                    Configure Payment Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
