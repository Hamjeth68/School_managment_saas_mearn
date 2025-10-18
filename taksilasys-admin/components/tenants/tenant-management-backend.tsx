"use client"

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, Building2, MoreHorizontal, Users, Calendar, Search, Plus, Filter, Download, ChevronLeft, ChevronRight, Loader2, RefreshCw, AlertTriangle } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { useSchools, useConnectionStatus } from "@/hooks/use-backend-api"
import type { School, CreateSchoolRequest } from "@/lib/backend-api"
import { SchoolDetailsModal } from "./school-details-modal"
import { EditSchoolModal } from "./edit-school-modal"
import { ManageUsersModal } from "./manage-users-modal"
import { ViewBillingModal } from "./view-billing-modal"
import { DeleteSchoolDialog } from "./delete-school-dialog"

const statusColors = {
  active: "bg-green-100 text-green-800",
  suspended: "bg-red-100 text-red-800", 
  trial: "bg-blue-100 text-blue-800",
  inactive: "bg-gray-100 text-gray-800"
}

const planColors = {
  basic: "bg-gray-100 text-gray-800",
  standard: "bg-blue-100 text-blue-800",
  premium: "bg-purple-100 text-purple-800"
}

interface BulkOperationDialogProps {
  isOpen: boolean
  onClose: () => void
  selectedSchools: School[]
  operation: 'activate' | 'suspend' | 'delete' | 'changePlan' | null
  onConfirm: (operation: string, data?: any) => void
  loading: boolean
}

const BulkOperationDialog: React.FC<BulkOperationDialogProps> = ({
  isOpen,
  onClose,
  selectedSchools,
  operation,
  onConfirm,
  loading
}) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('basic')

  const getTitle = () => {
    switch (operation) {
      case 'activate': return 'Activate Schools'
      case 'suspend': return 'Suspend Schools'
      case 'delete': return 'Delete Schools'
      case 'changePlan': return 'Change Subscription Plan'
      default: return 'Bulk Operation'
    }
  }

  const getDescription = () => {
    const count = selectedSchools.length
    switch (operation) {
      case 'activate': 
        return `Are you sure you want to activate ${count} school${count > 1 ? 's' : ''}? This will enable their access to the platform.`
      case 'suspend': 
        return `Are you sure you want to suspend ${count} school${count > 1 ? 's' : ''}? This will temporarily disable their access.`
      case 'delete': 
        return `Are you sure you want to delete ${count} school${count > 1 ? 's' : ''}? This action cannot be undone.`
      case 'changePlan': 
        return `Change the subscription plan for ${count} school${count > 1 ? 's' : ''} to the selected plan.`
      default: 
        return 'Confirm bulk operation'
    }
  }

  const handleConfirm = () => {
    if (operation === 'changePlan') {
      onConfirm(operation, { plan: selectedPlan })
    } else {
      onConfirm(operation!, {})
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
          <DialogDescription>{getDescription()}</DialogDescription>
        </DialogHeader>
        
        {operation === 'changePlan' && (
          <div className="py-4">
            <Label htmlFor="plan">Select New Plan</Label>
            <Select value={selectedPlan} onValueChange={setSelectedPlan}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Basic Plan</SelectItem>
                <SelectItem value="standard">Standard Plan</SelectItem>
                <SelectItem value="premium">Premium Plan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button 
            onClick={handleConfirm}
            disabled={loading}
            variant={operation === 'delete' ? 'destructive' : 'default'}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface CreateSchoolDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateSchoolRequest, setFieldErrors: (errors: Record<string, string>) => void) => void
  loading: boolean
}

const CreateSchoolDialog: React.FC<CreateSchoolDialogProps> = ({
  isOpen,
  onClose,
  onSubmit,
  loading
}) => {
  const [formData, setFormData] = useState<CreateSchoolRequest>({
    schoolName: '',
    displayName: '',
    contactEmail: '',
    contactPhone: '',
    address: '',
    domain: '',
    subscriptionPlan: 'basic',
    adminDetails: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      phone: '',
      address: ''
    }
  })
  
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}
    
    // Basic required field validation
    if (!formData.schoolName.trim()) {
      errors.schoolName = 'School name is required'
    } else if (formData.schoolName.length < 2) {
      errors.schoolName = 'School name must be at least 2 characters'
    }
    
    if (!formData.displayName.trim()) {
      errors.displayName = 'Display name is required'
    }
    
    if (!formData.contactEmail.trim()) {
      errors.contactEmail = 'Contact email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      errors.contactEmail = 'Please enter a valid email address'
    }
    
    // Domain validation (if provided)
    if (formData.domain && !/^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.([a-zA-Z]{2,}|[a-zA-Z]{2,}\.[a-zA-Z]{2,})$/.test(formData.domain)) {
      errors.domain = 'Please enter a valid domain (e.g., school.edu)'
    }
    
    // Admin details validation
    if (!formData.adminDetails.firstName.trim()) {
      errors.adminFirstName = 'First name is required'
    }
    
    if (!formData.adminDetails.lastName.trim()) {
      errors.adminLastName = 'Last name is required'
    }
    
    if (!formData.adminDetails.email.trim()) {
      errors.adminEmail = 'Admin email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.adminDetails.email)) {
      errors.adminEmail = 'Please enter a valid email address'
    }
    
    if (!formData.adminDetails.password) {
      errors.adminPassword = 'Password is required'
    } else if (formData.adminDetails.password.length < 6) {
      errors.adminPassword = 'Password must be at least 6 characters'
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData, setValidationErrors)
    }
  }

  const resetForm = () => {
    setFormData({
      schoolName: '',
      displayName: '',
      contactEmail: '',
      contactPhone: '',
      address: '',
      domain: '',
      subscriptionPlan: 'basic',
      adminDetails: {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phone: '',
        address: ''
      }
    })
    setValidationErrors({})
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New School</DialogTitle>
          <DialogDescription>
            Add a new school to the platform with an admin account.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="schoolName">School Name *</Label>
              <Input
                id="schoolName"
                value={formData.schoolName}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, schoolName: e.target.value }))
                  if (validationErrors.schoolName) {
                    setValidationErrors(prev => ({ ...prev, schoolName: '' }))
                  }
                }}
                required
                className={validationErrors.schoolName ? 'border-red-500' : ''}
              />
              {validationErrors.schoolName && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.schoolName}</p>
              )}
            </div>
            <div>
              <Label htmlFor="displayName">Display Name *</Label>
              <Input
                id="displayName"
                value={formData.displayName}
                onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contactEmail">Contact Email *</Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, contactEmail: e.target.value }))
                  if (validationErrors.contactEmail) {
                    setValidationErrors(prev => ({ ...prev, contactEmail: '' }))
                  }
                }}
                required
                className={validationErrors.contactEmail ? 'border-red-500' : ''}
              />
              {validationErrors.contactEmail && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.contactEmail}</p>
              )}
            </div>
            <div>
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input
                id="contactPhone"
                value={formData.contactPhone}
                onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="domain">Domain</Label>
              <Input
                id="domain"
                value={formData.domain}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, domain: e.target.value }))
                  if (validationErrors.domain) {
                    setValidationErrors(prev => ({ ...prev, domain: '' }))
                  }
                }}
                placeholder="e.g., myschool.edu"
                className={validationErrors.domain ? 'border-red-500' : ''}
              />
              {validationErrors.domain && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.domain}</p>
              )}
            </div>
            <div>
              <Label htmlFor="subscriptionPlan">Subscription Plan</Label>
              <Select 
                value={formData.subscriptionPlan} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, subscriptionPlan: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic Plan</SelectItem>
                  <SelectItem value="standard">Standard Plan</SelectItem>
                  <SelectItem value="premium">Premium Plan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-2">Admin Account Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="adminFirstName">First Name *</Label>
                <Input
                  id="adminFirstName"
                  value={formData.adminDetails.firstName}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    adminDetails: { ...prev.adminDetails, firstName: e.target.value }
                  }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="adminLastName">Last Name *</Label>
                <Input
                  id="adminLastName"
                  value={formData.adminDetails.lastName}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    adminDetails: { ...prev.adminDetails, lastName: e.target.value }
                  }))}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label htmlFor="adminEmail">Email *</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={formData.adminDetails.email}
                  onChange={(e) => {
                    setFormData(prev => ({
                      ...prev,
                      adminDetails: { ...prev.adminDetails, email: e.target.value }
                    }))
                    if (validationErrors.adminEmail) {
                      setValidationErrors(prev => ({ ...prev, adminEmail: '' }))
                    }
                  }}
                  required
                  className={validationErrors.adminEmail ? 'border-red-500' : ''}
                />
                {validationErrors.adminEmail && (
                  <p className="text-sm text-red-500 mt-1">{validationErrors.adminEmail}</p>
                )}
              </div>
              <div>
                <Label htmlFor="adminPassword">Password *</Label>
                <Input
                  id="adminPassword"
                  type="password"
                  value={formData.adminDetails.password}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    adminDetails: { ...prev.adminDetails, password: e.target.value }
                  }))}
                  required
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create School
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export const TenantManagementBackend: React.FC = () => {
  const [selectedSchools, setSelectedSchools] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [planFilter, setPlanFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize] = useState(10)
  const [bulkDialogOpen, setBulkDialogOpen] = useState(false)
  const [bulkOperation, setBulkOperation] = useState<'activate' | 'suspend' | 'delete' | 'changePlan' | null>(null)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [bulkLoading, setBulkLoading] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)
  
  // Modal states
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null)
  const [detailsModalOpen, setDetailsModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [usersModalOpen, setUsersModalOpen] = useState(false)
  const [billingModalOpen, setBillingModalOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [editLoading, setEditLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { toast } = useToast()
  
  // Connection status
  const { status: connectionStatus } = useConnectionStatus()

  // Schools data with filters
  const {
    schools,
    pagination,
    loading,
    error,
    refetch,
    createSchool,
    updateSchool,
    bulkUpdate,
    exportSchools
  } = useSchools({
    page: currentPage,
    limit: pageSize,
    search: searchTerm || undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined,
    plan: planFilter !== 'all' ? planFilter : undefined
  })

  // Get selected school objects
  const selectedSchoolObjects = useMemo(() => 
    schools.filter(school => selectedSchools.includes(school.id)),
    [schools, selectedSchools]
  )

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedSchools(schools.map(school => school.id))
    } else {
      setSelectedSchools([])
    }
  }

  const handleSelectSchool = (schoolId: string, checked: boolean) => {
    if (checked) {
      setSelectedSchools(prev => [...prev, schoolId])
    } else {
      setSelectedSchools(prev => prev.filter(id => id !== schoolId))
    }
  }

  const handleBulkOperation = (operation: 'activate' | 'suspend' | 'delete' | 'changePlan') => {
    if (selectedSchools.length === 0) {
      toast({
        title: "No schools selected",
        description: "Please select at least one school to perform bulk operations.",
        variant: "destructive"
      })
      return
    }
    setBulkOperation(operation)
    setBulkDialogOpen(true)
  }

  const executeBulkOperation = async (operation: string, data?: any) => {
    setBulkLoading(true)
    try {
      const result = await bulkUpdate(selectedSchools, operation as any, data)
      if (result.success) {
        toast({
          title: "Success",
          description: `Bulk ${operation} completed successfully`,
        })
        setSelectedSchools([])
        setBulkDialogOpen(false)
      } else {
        toast({
          title: "Error",
          description: result.error || "Bulk operation failed",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error", 
        description: "An unexpected error occurred",
        variant: "destructive"
      })
    } finally {
      setBulkLoading(false)
    }
  }

  const handleCreateSchool = async (data: CreateSchoolRequest, setFieldErrors: (errors: Record<string, string>) => void) => {
    setCreateLoading(true)
    // Clear any existing field errors
    setFieldErrors({})
    
    try {
      const result = await createSchool(data)
      if (result.success) {
        toast({
          title: "Success",
          description: "School created successfully",
        })
        setCreateDialogOpen(false)
        // Form will be reset automatically when dialog closes
      } else {
        // Handle field-specific errors from backend
        if ((result as any).field) {
          // Set field-specific validation error
          setFieldErrors({ [(result as any).field]: result.error || "Invalid value" })
        }
        
        toast({
          title: "Error",
          description: result.error || "Failed to create school",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      })
    } finally {
      setCreateLoading(false)
    }
  }

  const handleExport = async (format: 'csv' | 'json' = 'csv') => {
    try {
      const result = await exportSchools({ format })
      if (result.success) {
        toast({
          title: "Success",
          description: "Schools exported successfully",
        })
        // Handle the downloaded file
      } else {
        toast({
          title: "Error",
          description: result.error || "Export failed",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Export failed",
        variant: "destructive"
      })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  // Modal handlers
  const handleViewDetails = (school: School) => {
    setSelectedSchool(school)
    setDetailsModalOpen(true)
  }

  const handleEditSchool = (school: School) => {
    setSelectedSchool(school)
    setEditModalOpen(true)
  }

  const handleManageUsers = (school: School) => {
    setSelectedSchool(school)
    setUsersModalOpen(true)
  }

  const handleViewBilling = (school: School) => {
    setSelectedSchool(school)
    setBillingModalOpen(true)
  }

  const handleDeleteSchool = (school: School) => {
    setSelectedSchool(school)
    setDeleteDialogOpen(true)
  }

  const handleSaveSchool = async (schoolId: string, updates: Partial<School>) => {
    setEditLoading(true)
    try {
      const result = await updateSchool(schoolId, updates)
      if (result.success) {
        toast({
          title: "Success",
          description: "School updated successfully",
        })
        setEditModalOpen(false)
        setSelectedSchool(null)
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to update school",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      })
    } finally {
      setEditLoading(false)
    }
  }

  const handleConfirmDelete = async (schoolId: string) => {
    setDeleteLoading(true)
    try {
      // Make direct API call for delete
      const response = await fetch(`http://localhost:5000/api/saas/schools/${schoolId}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      const result = await response.json()
      
      if (response.ok && result.success) {
        toast({
          title: "Success",
          description: result.message || "School deleted successfully",
        })
        setDeleteDialogOpen(false)
        setSelectedSchool(null)
        // Refresh the schools list
        refetch()
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to delete school",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      })
    } finally {
      setDeleteLoading(false)
    }
  }

  // Show connection status if not available
  if (!connectionStatus.available) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">School Management</h1>
          <Button onClick={() => window.location.reload()} variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry Connection
          </Button>
        </div>
        
        <Card>
          <CardContent className="p-8 text-center">
            <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Backend Connection Failed</h2>
            <p className="text-muted-foreground mb-4">
              Unable to connect to the backend server. Please check:
            </p>
            <ul className="text-left max-w-md mx-auto space-y-1 text-sm text-muted-foreground">
              <li>• Backend server is running on port 5000</li>
              <li>• Network connection is stable</li>
              <li>• Firewall is not blocking the connection</li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Error: {connectionStatus.error}
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">School Management</h1>
          <p className="text-muted-foreground">
            Manage and monitor all schools on your platform
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create School
          </Button>
        </div>
      </div>

      {/* Connection Status */}
      {connectionStatus.available && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center text-green-800">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Connected to backend server 
              {connectionStatus.latency && (
                <span className="ml-2 text-sm">({connectionStatus.latency}ms)</span>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Total Schools</p>
                <p className="text-2xl font-bold">{pagination?.total || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Active Schools</p>
                <p className="text-2xl font-bold">
                  {schools.filter(s => s.isActive).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Trial Schools</p>
                <p className="text-2xl font-bold">
                  {schools.filter(s => s.subscription.status === 'trial').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm text-muted-foreground">Suspended</p>
                <p className="text-2xl font-bold">
                  {schools.filter(s => s.subscription.status === 'suspended').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search schools..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              <Select value={planFilter} onValueChange={setPlanFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Plans</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={() => handleExport('csv')}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedSchools.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {selectedSchools.length} school{selectedSchools.length > 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleBulkOperation('activate')}>
                  Activate
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkOperation('suspend')}>
                  Suspend
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleBulkOperation('changePlan')}>
                  Change Plan
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleBulkOperation('delete')}>
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Schools Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
              <p>Loading schools...</p>
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-600">
              <AlertTriangle className="h-8 w-8 mx-auto mb-4" />
              <p>{error}</p>
              <Button onClick={refetch} className="mt-4" variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Retry
              </Button>
            </div>
          ) : schools.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Building2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No schools found</p>
              <Button onClick={() => setCreateDialogOpen(true)} className="mt-4">
                <Plus className="mr-2 h-4 w-4" />
                Create First School
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox 
                      checked={selectedSchools.length === schools.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>School</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schools.map((school) => (
                  <TableRow key={school.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedSchools.includes(school.id)}
                        onCheckedChange={(checked) => handleSelectSchool(school.id, !!checked)}
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{school.displayName}</div>
                        <div className="text-sm text-muted-foreground">{school.name}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="text-sm">{school.contactInfo.email}</div>
                        <div className="text-sm text-muted-foreground">{school.contactInfo.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={planColors[school.subscription.plan]}>
                        {school.subscription.plan}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[school.subscription.status]}>
                        {school.subscription.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {school.stats ? school.stats.totalUsers : 0} users
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(school.createdAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(school)}>
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditSchool(school)}>
                            Edit School
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleManageUsers(school)}>
                            Manage Users
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleViewBilling(school)}>
                            View Billing
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteSchool(school)}
                          >
                            Delete School
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} results
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={!pagination.hasPrev}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
              disabled={!pagination.hasNext}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Dialogs */}
      <BulkOperationDialog
        isOpen={bulkDialogOpen}
        onClose={() => setBulkDialogOpen(false)}
        selectedSchools={selectedSchoolObjects}
        operation={bulkOperation}
        onConfirm={executeBulkOperation}
        loading={bulkLoading}
      />

      <CreateSchoolDialog
        isOpen={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onSubmit={handleCreateSchool}
        loading={createLoading}
      />

      {/* Action Modals */}
      <SchoolDetailsModal
        school={selectedSchool}
        isOpen={detailsModalOpen}
        onClose={() => {
          setDetailsModalOpen(false)
          setSelectedSchool(null)
        }}
      />

      <EditSchoolModal
        school={selectedSchool}
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false)
          setSelectedSchool(null)
        }}
        onSave={handleSaveSchool}
        loading={editLoading}
      />

      <ManageUsersModal
        school={selectedSchool}
        isOpen={usersModalOpen}
        onClose={() => {
          setUsersModalOpen(false)
          setSelectedSchool(null)
        }}
      />

      <ViewBillingModal
        school={selectedSchool}
        isOpen={billingModalOpen}
        onClose={() => {
          setBillingModalOpen(false)
          setSelectedSchool(null)
        }}
      />

      <DeleteSchoolDialog
        school={selectedSchool}
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false)
          setSelectedSchool(null)
        }}
        onConfirm={handleConfirmDelete}
        loading={deleteLoading}
      />
    </div>
  )
}
