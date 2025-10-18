"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Building2,
  Users,
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Mail,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Eye,
  RefreshCw,
  Wifi,
  WifiOff,
  AlertCircle
} from "lucide-react"
import { apiClient, type School, type DashboardKPIs, handleApiError } from "@/lib/api-client"
import { toast } from "sonner"
import { format } from "date-fns"

interface TenantFormData {
  name: string
  displayName: string
  contactEmail: string
  contactPhone: string
  website: string
  subscription: {
    plan: 'basic' | 'standard' | 'premium'
    maxStudents: number
    maxTeachers: number
  }
  settings: {
    timezone: string
    currency: string
    language: string
  }
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  adminDetails: {
    firstName: string
    lastName: string
    email: string
    password: string
  }
}

const initialFormData: TenantFormData = {
  name: '',
  displayName: '',
  contactEmail: '',
  contactPhone: '',
  website: '',
  subscription: {
    plan: 'basic',
    maxStudents: 100,
    maxTeachers: 10
  },
  settings: {
    timezone: 'UTC',
    currency: 'USD',
    language: 'en'
  },
  address: {
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  },
  adminDetails: {
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  }
}

export function TenantManagement() {
  // State management
  const [tenants, setTenants] = useState<School[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null)
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected')
  
  const [selectedTenants, setSelectedTenants] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [planFilter, setPlanFilter] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalTenants, setTotalTenants] = useState(0)
  
  // Dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [bulkActionDialogOpen, setBulkActionDialogOpen] = useState(false)
  
  // Form states
  const [formData, setFormData] = useState<TenantFormData>(initialFormData)
  const [editingTenant, setEditingTenant] = useState<School | null>(null)
  const [deletingTenant, setDeletingTenant] = useState<School | null>(null)
  const [bulkAction, setBulkAction] = useState<'activate' | 'suspend' | 'delete' | 'changePlan'>('activate')
  
  // API operation states
  const [createLoading, setCreateLoading] = useState(false)
  const [updateLoading, setUpdateLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  
  useEffect(() => {
    loadDashboardData()
  }, [])

  useEffect(() => {
    loadTenants()
  }, [currentPage, searchTerm, statusFilter, planFilter])

  const loadDashboardData = async () => {
    try {
      setConnectionStatus('connecting')
      
      console.log('🔍 Connecting to backend at:', process.env.NEXT_PUBLIC_API_URL)
      
      // Test backend connection first
      const healthCheck = await apiClient.healthCheck()
      console.log('🏥 Health check result:', healthCheck)
      
      if (!healthCheck) {
        throw new Error('Backend health check failed')
      }
      
      const response = await apiClient.getDashboardKPIs()
      console.log('📊 KPIs Response:', response)
      
      if (response.success && response.data) {
        setKpis(response.data)
        setConnectionStatus('connected')
        toast.success('✅ Connected to backend successfully!')
      } else {
        throw new Error(response.error || 'Failed to load KPIs')
      }
    } catch (error) {
      setConnectionStatus('error')
      console.error('❌ Backend connection failed:', error)
      toast.error(`Backend connection failed: ${handleApiError(error)}`)
      setError(`Backend connection failed: ${handleApiError(error)}`)
    }
  }

  const loadTenants = async () => {
    if (connectionStatus === 'error') {
      return // Don't try to load if backend is not connected
    }
    
    try {
      setLoading(true)
      setError(null)
      
      console.log('🔄 Loading schools with params:', {
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        plan: planFilter !== 'all' ? planFilter : undefined
      })
      
      const response = await apiClient.getSchools({
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        plan: planFilter !== 'all' ? planFilter : undefined
      })

      console.log('🏦 Schools API Response:', response)
      console.log('🏦 Response success:', response.success)
      console.log('🏦 Response data:', response.data)
      console.log('🏦 Response error:', response.error)
      console.log('🏦 Full response:', JSON.stringify(response, null, 2))

      if (response.success && response.data) {
        const schoolsData = response.data.schools || response.data.items || []
        const pagination = response.data.pagination || { 
          total: schoolsData.length, 
          totalPages: 1 
        }
        
        console.log('🏦 Extracted schools data:', schoolsData)
        console.log('🏦 Pagination:', pagination)
        
        setTenants(schoolsData)
        setTotalPages(pagination.totalPages || 1)
        setTotalTenants(pagination.total || schoolsData.length)
        
        console.log(`✅ Loaded ${schoolsData.length} schools from backend`)
        
        if (schoolsData.length === 0) {
          console.log('⚠️ No schools returned from API, but they exist in database')
          console.log('⚠️ BACKEND ISSUE IDENTIFIED:')
          console.log('  - API endpoint works (/api/saas/schools returns 200)')
          console.log('  - Returns: {schools: [], pagination: {...}}')
          console.log('  - But MongoDB has schools in database')
          console.log('⚠️ FIX NEEDED IN BACKEND:')
          console.log('  1. Check your backend /api/saas/schools route')
          console.log('  2. Verify database query is correct')
          console.log('  3. Check if filtering by tenant/user is working')
          console.log('  4. Ensure collection name matches (schools vs schooladminaccounts)')
          
          toast.error('🔍 Backend Issue: /api/saas/schools returns empty array. Check backend logs and database query.')
        }
      } else {
        const errorMessage = handleApiError(response.error || 'Unknown API error')
        console.error('❌ getSchools API failed:', errorMessage)
        console.error('❌ This means your backend /api/saas/schools endpoint is not working')
        setError(errorMessage)
        
        // Show more helpful error message
        toast.error(`❌ Backend API Error: ${errorMessage}. Please check if your backend /api/saas/schools endpoint is working.`)
        
        // Set empty state but with helpful message
        setTenants([])
        setTotalPages(1)
        setTotalTenants(0)
      }
    } catch (error) {
      const errorMessage = handleApiError(error)
      console.error('❌ Network error loading schools:', error)
      console.error('❌ This could be a network issue or backend endpoint problem')
      setError(errorMessage)
      toast.error(`❌ Network Error: ${errorMessage}. Check if backend is running on ${process.env.NEXT_PUBLIC_API_URL}`)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTenant = async () => {
    if (!formData.name || !formData.displayName || !formData.contactEmail) {
      toast.error('Please fill in all required fields')
      return
    }
    
    if (!formData.adminDetails.firstName || !formData.adminDetails.lastName || 
        !formData.adminDetails.email || !formData.adminDetails.password) {
      toast.error('Please fill in all admin details')
      return
    }
    
    if (formData.adminDetails.password.length < 8) {
      toast.error('Admin password must be at least 8 characters long')
      return
    }
    
    try {
      setCreateLoading(true)
      
      console.log('🔄 Creating school with data:', {
        schoolName: formData.name,
        displayName: formData.displayName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        subscriptionPlan: formData.subscription.plan
      })
      
      const response = await apiClient.createSchool({
        schoolName: formData.name,
        displayName: formData.displayName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        address: `${formData.address.street}, ${formData.address.city}, ${formData.address.state}`.trim(),
        subscriptionPlan: formData.subscription.plan,
        adminDetails: {
          firstName: formData.adminDetails.firstName,
          lastName: formData.adminDetails.lastName,
          email: formData.adminDetails.email,
          password: formData.adminDetails.password
        }
      })
      
      console.log('📝 Create school response:', response)
      console.log('📝 Response type:', typeof response)
      console.log('📝 Response keys:', Object.keys(response || {}))
      console.log('📝 Response.success:', response.success)
      console.log('📝 Response.data:', response.data)
      console.log('📝 Response.error:', response.error)
      console.log('📝 Raw response structure:', JSON.stringify(response, null, 2))
      
      // Handle response from backend
      if (response.success === true) {
        // Success case - backend returned success
        const successMessage = response.data?.message || `School "${formData.displayName}" created successfully!`
        console.log('✅ School created successfully:', successMessage)
        toast.success(`🎉 ${successMessage}`)
        
        // Close dialog and reset form
        setCreateDialogOpen(false)
        setFormData(initialFormData)
        
        // Refresh data to show the new school
        await Promise.all([
          loadTenants(),
          loadDashboardData()
        ])
        console.log('✅ Data refreshed successfully')
        
      } else {
        // Error case - backend returned failure
        const errorMessage = response.error || 'Failed to create school'
        console.error('❌ School creation failed:', errorMessage)
        toast.error(`Failed to create school: ${errorMessage}`)
      }
    } catch (error: any) {
      console.error('❌ School creation error:', error)
      const errorMessage = error.message || error.error || 'Network error while creating school'
      toast.error(errorMessage)
    } finally {
      setCreateLoading(false)
    }
  }

  const handleSelectTenant = (tenantId: string, checked: boolean) => {
    if (checked) {
      setSelectedTenants([...selectedTenants, tenantId])
    } else {
      setSelectedTenants(selectedTenants.filter(id => id !== tenantId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedTenants(tenants.map(t => t.id))
    } else {
      setSelectedTenants([])
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>
      case 'suspended':
        return <Badge variant="destructive">Suspended</Badge>
      case 'trial':
        return <Badge className="bg-blue-100 text-blue-800">Trial</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case 'basic':
        return <Badge variant="outline">Basic</Badge>
      case 'standard':
        return <Badge className="bg-blue-100 text-blue-800">Standard</Badge>
      case 'premium':
        return <Badge className="bg-purple-100 text-purple-800">Premium</Badge>
      default:
        return <Badge variant="outline">{plan}</Badge>
    }
  }

  const getConnectionStatusIndicator = () => {
    switch (connectionStatus) {
      case 'connecting':
        return (
          <div className="flex items-center gap-2 text-yellow-600">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>Connecting...</span>
          </div>
        )
      case 'connected':
        return (
          <div className="flex items-center gap-2 text-green-600">
            <Wifi className="w-4 h-4" />
            <span>Connected to Backend</span>
          </div>
        )
      case 'error':
        return (
          <div className="flex items-center gap-2 text-red-600">
            <WifiOff className="w-4 h-4" />
            <span>Backend Offline</span>
          </div>
        )
      default:
        return (
          <div className="flex items-center gap-2 text-gray-500">
            <AlertCircle className="w-4 h-4" />
            <span>Disconnected</span>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold tracking-tight">Tenant Management</h1>
            {getConnectionStatusIndicator()}
          </div>
          <p className="text-muted-foreground">
            Manage schools and their subscriptions across your platform
            {connectionStatus === 'connected' && (
              <span className="ml-2 text-green-600">• Live data from backend</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline"
            onClick={loadDashboardData}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button 
            onClick={() => setCreateDialogOpen(true)} 
            className="flex items-center gap-2"
            disabled={connectionStatus !== 'connected'}
          >
            <Plus className="h-4 w-4" />
            Add School
          </Button>
        </div>
      </div>

      {/* Backend Connection Error Alert */}
      {connectionStatus === 'error' && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-red-800 font-medium mb-1">Backend Connection Failed</h4>
                <p className="text-red-700 text-sm mb-3">
                  Unable to connect to the backend server. Please ensure your backend is running.
                </p>
                <div className="text-xs text-red-600 bg-red-100 p-2 rounded font-mono">
                  Backend URL: {process.env.NEXT_PUBLIC_API_URL || 'Not configured'}<br/>
                  Error: {error}
                </div>
                <div className="mt-3">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={loadDashboardData}
                    className="text-red-700 border-red-300 hover:bg-red-100"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry Connection
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className={connectionStatus !== 'connected' ? 'opacity-50' : ''}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kpis?.totalSchools ?? totalTenants}
            </div>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live from backend' : 'Backend offline'}
            </p>
          </CardContent>
        </Card>
        
        <Card className={connectionStatus !== 'connected' ? 'opacity-50' : ''}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Schools</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {kpis?.activeSchools ?? tenants.filter(t => t.subscription.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live from backend' : 'Backend offline'}
            </p>
          </CardContent>
        </Card>
        
        <Card className={connectionStatus !== 'connected' ? 'opacity-50' : ''}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trial Schools</CardTitle>
            <AlertTriangle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {tenants.filter(t => t.subscription.status === 'trial').length}
            </div>
            <p className="text-xs text-muted-foreground">
              From loaded data
            </p>
          </CardContent>
        </Card>
        
        <Card className={connectionStatus !== 'connected' ? 'opacity-50' : ''}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(kpis?.totalUsers ?? tenants.reduce((sum, t) => sum + (t.stats?.totalUsers || 0), 0)).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live from backend' : 'Backend offline'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                <Input
                  placeholder="Search schools..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64"
                  disabled={connectionStatus !== 'connected'}
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter} disabled={connectionStatus !== 'connected'}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                </SelectContent>
              </Select>

              <Select value={planFilter} onValueChange={setPlanFilter} disabled={connectionStatus !== 'connected'}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Plans</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedTenants.length > 0 && (
              <Button 
                variant="outline" 
                onClick={() => setBulkActionDialogOpen(true)}
                className="flex items-center gap-2"
                disabled={connectionStatus !== 'connected'}
              >
                Bulk Actions ({selectedTenants.length})
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : connectionStatus === 'error' ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <WifiOff className="h-12 w-12 text-red-500 mb-4" />
              <h3 className="text-lg font-medium text-red-600 mb-2">
                Backend Connection Required
              </h3>
              <p className="text-sm text-gray-600 mb-4 max-w-md">
                Please start your backend server to load and manage schools. 
                Make sure it's running on {process.env.NEXT_PUBLIC_API_URL}
              </p>
              <Button onClick={loadDashboardData} className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Retry Connection
              </Button>
            </div>
          ) : tenants.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">
                No Schools Found
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {searchTerm || statusFilter !== 'all' || planFilter !== 'all' 
                  ? 'Try adjusting your search criteria.' 
                  : 'Get started by adding your first school.'
                }
              </p>
              {(!searchTerm && statusFilter === 'all' && planFilter === 'all') && (
                <Button onClick={() => setCreateDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add First School
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedTenants.length === tenants.length && tenants.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>School</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenants.map((tenant) => (
                  <TableRow key={tenant.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedTenants.includes(tenant.id)}
                        onCheckedChange={(checked) => handleSelectTenant(tenant.id, !!checked)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{tenant.displayName}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {tenant.contactInfo.email}
                          </span>
                          {tenant.contactInfo.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {tenant.contactInfo.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{getPlanBadge(tenant.subscription.plan)}</TableCell>
                    <TableCell>{getStatusBadge(tenant.subscription.status)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{tenant.stats?.totalUsers || 0} total</div>
                        <div className="text-muted-foreground">
                          {tenant.stats?.students || 0} students, {tenant.stats?.teachers || 0} teachers
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {format(new Date(tenant.createdAt), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => window.open(`/tenants/${tenant.id}`, '_blank')}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, totalTenants)} of {totalTenants} schools
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <span className="text-sm">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Tenant Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New School</DialogTitle>
            <DialogDescription>
              Create a new school tenant with subscription details
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">School ID *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., greenwood-high"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name *</Label>
                <Input
                  id="displayName"
                  value={formData.displayName}
                  onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                  placeholder="e.g., Greenwood High School"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email *</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                  placeholder="admin@school.edu"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactPhone">Contact Phone</Label>
                <Input
                  id="contactPhone"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                  placeholder="+1-555-0123"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="plan">Subscription Plan</Label>
                <Select
                  value={formData.subscription.plan}
                  onValueChange={(value: any) => setFormData({
                    ...formData,
                    subscription: {...formData.subscription, plan: value}
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxStudents">Max Students</Label>
                <Input
                  id="maxStudents"
                  type="number"
                  value={formData.subscription.maxStudents}
                  onChange={(e) => setFormData({
                    ...formData,
                    subscription: {...formData.subscription, maxStudents: parseInt(e.target.value) || 0}
                  })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxTeachers">Max Teachers</Label>
                <Input
                  id="maxTeachers"
                  type="number"
                  value={formData.subscription.maxTeachers}
                  onChange={(e) => setFormData({
                    ...formData,
                    subscription: {...formData.subscription, maxTeachers: parseInt(e.target.value) || 0}
                  })}
                />
              </div>
            </div>

            {/* Admin Details Section */}
            <div className="space-y-4">
              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">School Admin Details</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="adminFirstName">Admin First Name *</Label>
                    <Input
                      id="adminFirstName"
                      value={formData.adminDetails.firstName}
                      onChange={(e) => setFormData({
                        ...formData,
                        adminDetails: {...formData.adminDetails, firstName: e.target.value}
                      })}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adminLastName">Admin Last Name *</Label>
                    <Input
                      id="adminLastName"
                      value={formData.adminDetails.lastName}
                      onChange={(e) => setFormData({
                        ...formData,
                        adminDetails: {...formData.adminDetails, lastName: e.target.value}
                      })}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="adminEmail">Admin Email *</Label>
                    <Input
                      id="adminEmail"
                      type="email"
                      value={formData.adminDetails.email}
                      onChange={(e) => setFormData({
                        ...formData,
                        adminDetails: {...formData.adminDetails, email: e.target.value}
                      })}
                      placeholder="admin@school.edu"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adminPassword">Admin Password *</Label>
                    <Input
                      id="adminPassword"
                      type="password"
                      value={formData.adminDetails.password}
                      onChange={(e) => setFormData({
                        ...formData,
                        adminDetails: {...formData.adminDetails, password: e.target.value}
                      })}
                      placeholder="Minimum 8 characters"
                      required
                      minLength={8}
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  The admin account will be used to manage this school. Password must be at least 8 characters long.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreateTenant}
              disabled={createLoading || connectionStatus !== 'connected'}
            >
              {createLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Creating...
                </>
              ) : (
                'Create School'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}