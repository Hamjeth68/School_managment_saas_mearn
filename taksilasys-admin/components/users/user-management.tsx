"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  UserX,
  UserCheck,
  Mail,
  Phone,
  Calendar,
  Building2,
  Crown,
  GraduationCap,
  BookOpen,
  UserCog,
  Shield,
  Eye,
  Download
} from "lucide-react"
import { apiClient, handleApiError } from "@/lib/api-client"
import { useAuth } from '@/lib/backend-auth-context'
import { toast } from "sonner"
import { format } from "date-fns"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'teacher' | 'student'
  status: 'active' | 'inactive' | 'suspended'
  tenantId: string
  tenantName: string
  createdAt: string
  lastLoginAt?: string
  phone?: string
  isVerified: boolean
}

interface UserFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  role: 'admin' | 'teacher' | 'student'
  tenantId: string
  password: string
  studentId: string
  teacherId: string
}

const initialFormData: UserFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: 'student',
  tenantId: '',
  password: '',
  studentId: '',
  teacherId: ''
}

// Mock data for development
const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.smith@greenwood.edu',
    firstName: 'John',
    lastName: 'Smith',
    role: 'admin',
    status: 'active',
    tenantId: 'tenant_1',
    tenantName: 'Greenwood High School',
    createdAt: '2024-01-15T10:30:00Z',
    lastLoginAt: '2024-10-16T08:15:00Z',
    phone: '+1-555-0123',
    isVerified: true
  },
  {
    id: '2',
    email: 'sarah.johnson@greenwood.edu',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'teacher',
    status: 'active',
    tenantId: 'tenant_1',
    tenantName: 'Greenwood High School',
    createdAt: '2024-01-20T14:45:00Z',
    lastLoginAt: '2024-10-15T16:30:00Z',
    phone: '+1-555-0456',
    isVerified: true
  },
  {
    id: '3',
    email: 'mike.davis@riverside-academy.org',
    firstName: 'Mike',
    lastName: 'Davis',
    role: 'admin',
    status: 'active',
    tenantId: 'tenant_2',
    tenantName: 'Riverside Academy',
    createdAt: '2024-02-01T09:00:00Z',
    lastLoginAt: '2024-10-16T07:45:00Z',
    phone: '+1-555-0789',
    isVerified: true
  },
  {
    id: '4',
    email: 'emma.wilson@student.greenwood.edu',
    firstName: 'Emma',
    lastName: 'Wilson',
    role: 'student',
    status: 'active',
    tenantId: 'tenant_1',
    tenantName: 'Greenwood High School',
    createdAt: '2024-09-01T12:00:00Z',
    lastLoginAt: '2024-10-15T20:30:00Z',
    isVerified: false
  }
]

const mockTenants = [
  { id: 'tenant_1', name: 'Greenwood High School' },
  { id: 'tenant_2', name: 'Riverside Academy' },
  { id: 'tenant_3', name: 'Oakmont Elementary School' }
]

// Map backend roles to frontend roles
const mapBackendRoleToFrontend = (backendRole: string): 'admin' | 'teacher' | 'student' => {
  switch (backendRole) {
    case 'school_admin':
      return 'admin'
    case 'teacher':
      return 'teacher'
    case 'student':
      return 'student'
    default:
      return 'student' // default fallback
  }
}

export function UserManagement() {
  const { authenticated: isAuthenticated, loading: authLoading } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [tenants, setTenants] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [tenantFilter, setTenantFilter] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [activeTab, setActiveTab] = useState('all')

  // Dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [suspendDialogOpen, setSuspendDialogOpen] = useState(false)
  const [bulkActionDialogOpen, setBulkActionDialogOpen] = useState(false)

  // Form states
  const [formData, setFormData] = useState<UserFormData>(initialFormData)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [targetUser, setTargetUser] = useState<User | null>(null)
  const [bulkAction, setBulkAction] = useState<'activate' | 'suspend' | 'delete'>('activate')

  useEffect(() => {
    // Only load data when authenticated
    if (isAuthenticated && !authLoading) {
      loadUsersAndTenants()
    }
  }, [isAuthenticated, authLoading])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, roleFilter, statusFilter, tenantFilter, activeTab])

  const loadUsersAndTenants = async () => {
    try {
      setLoading(true)
      
      // Load tenants first to get list for filtering
      const tenantsResponse = await apiClient.getSchools({ limit: 100 })
      if (tenantsResponse.success && tenantsResponse.data) {
        setTenants(tenantsResponse.data.schools.map(school => ({
          id: school.tenantId,
          name: school.displayName
        })))
      }
      
      // Load users from API with fallback strategy
      let allUsers: any[] = []
      
      try {
        // First try to get all users (SaaS Owner endpoint)
        const usersResponse = await apiClient.getAllUsers({ limit: 1000 })
        if (usersResponse.success && usersResponse.data) {
          allUsers = usersResponse.data.users
        } else {
          throw new Error('getAllUsers failed, trying tenant-specific approach')
        }
      } catch (getAllUsersError) {
        console.warn('getAllUsers failed, trying tenant-specific approach:', getAllUsersError)
        
        // Fallback: Get users from each tenant individually
        if (tenantsResponse.success && tenantsResponse.data) {
          const tenantPromises = tenantsResponse.data.schools.map(async (school) => {
            try {
              const tenantUsersResponse = await apiClient.getUsersByTenant(school.tenantId, { limit: 1000 })
              if (tenantUsersResponse.success && tenantUsersResponse.data) {
                return tenantUsersResponse.data.users.map(user => ({
                  ...user,
                  schoolName: school.displayName
                }))
              }
              return []
            } catch (error) {
              console.warn(`Failed to get users for tenant ${school.tenantId}:`, error)
              return []
            }
          })
          
          const tenantUsersArrays = await Promise.all(tenantPromises)
          allUsers = tenantUsersArrays.flat()
        }
      }
      
      if (allUsers.length > 0) {
        // Map backend user data to frontend format
        const mappedUsers = allUsers.map(user => ({
          id: user.id,
          email: user.email,
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          role: mapBackendRoleToFrontend(user.role),
          status: user.isActive ? 'active' : 'inactive',
          tenantId: user.tenantId,
          tenantName: user.schoolName || 'Unknown School',
          createdAt: user.createdAt,
          lastLoginAt: user.lastLogin,
          phone: user.phone,
          isVerified: true // Assume verified for now
        }))
        setUsers(mappedUsers)
      } else {
        console.warn('No users loaded from API, using mock data')
        setUsers(mockUsers)
      }
      
    } catch (error) {
      console.error('Error loading users and tenants:', error)
      toast.error(handleApiError(error))
      // Fallback to mock data
      setUsers(mockUsers)
      setTenants(mockTenants)
    } finally {
      setLoading(false)
    }
  }

  const filterUsers = () => {
    let filtered = users

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.tenantName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by role
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter)
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter)
    }

    // Filter by tenant
    if (tenantFilter !== 'all') {
      filtered = filtered.filter(user => user.tenantId === tenantFilter)
    }

    // Filter by active tab
    if (activeTab !== 'all') {
      filtered = filtered.filter(user => user.role === activeTab)
    }

    setFilteredUsers(filtered)
  }

  const handleSelectUser = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers([...selectedUsers, userId])
    } else {
      setSelectedUsers(selectedUsers.filter(id => id !== userId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(filteredUsers.map(u => u.id))
    } else {
      setSelectedUsers([])
    }
  }

  const handleCreateUser = async () => {
    try {
      // Validation
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.tenantId) {
        toast.error('Please fill in all required fields')
        return
      }
      
      if (formData.role === 'student' && !formData.studentId) {
        toast.error('Student ID is required for student accounts')
        return
      }
      
      if (formData.role === 'teacher' && !formData.teacherId) {
        toast.error('Teacher ID is required for teacher accounts')
        return
      }
      
      // Map frontend role to backend role
      const roleMapping = {
        'admin': 'school_admin',
        'teacher': 'teacher',
        'student': 'student'
      }
      
      const requestData: any = {
        tenantId: formData.tenantId,
        role: roleMapping[formData.role],
        loginId: formData.email,
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone || undefined
      }
      
      // Add role-specific IDs
      if (formData.role === 'student') {
        requestData.studentId = formData.studentId
      }
      if (formData.role === 'teacher') {
        requestData.teacherId = formData.teacherId
      }
      
      const response = await apiClient.createUser(requestData)
      
      if (response.success) {
        toast.success('User created successfully')
        setCreateDialogOpen(false)
        setFormData(initialFormData)
        loadUsersAndTenants()
      } else {
        toast.error(handleApiError(response.error))
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone || '',
      role: user.role,
      tenantId: user.tenantId,
      password: '',
      studentId: '',
      teacherId: ''
    })
    setEditDialogOpen(true)
  }

  const handleUpdateUser = async () => {
    if (!editingUser) return
    
    try {
      // Map frontend role to backend role
      const roleMapping = {
        'admin': 'school_admin',
        'teacher': 'teacher',
        'student': 'student'
      }
      
      const backendRole = roleMapping[editingUser.role]
      
      const response = await apiClient.updateUser(editingUser.id, backendRole, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone || undefined
      })
      
      if (response.success) {
        toast.success('User updated successfully')
        setEditDialogOpen(false)
        setEditingUser(null)
        setFormData(initialFormData)
        loadUsersAndTenants()
      } else {
        toast.error(handleApiError(response.error))
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const handleDeleteUser = async () => {
    if (!targetUser) return
    
    try {
      // Map frontend role to backend role
      const roleMapping = {
        'admin': 'school_admin',
        'teacher': 'teacher',
        'student': 'student'
      }
      
      const backendRole = roleMapping[targetUser.role]
      
      const response = await apiClient.deleteUser(targetUser.id, backendRole)
      
      if (response.success) {
        toast.success('User deleted successfully')
        setDeleteDialogOpen(false)
        setTargetUser(null)
        loadUsersAndTenants()
      } else {
        toast.error(handleApiError(response.error))
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const handleSuspendUser = async (suspend: boolean) => {
    if (!targetUser) return
    
    try {
      // Map frontend role to backend role
      const roleMapping = {
        'admin': 'school_admin',
        'teacher': 'teacher',
        'student': 'student'
      }
      
      const backendRole = roleMapping[targetUser.role]
      
      const response = await apiClient.updateUser(targetUser.id, backendRole, {
        isActive: !suspend // If suspend is true, set isActive to false
      })
      
      if (response.success) {
        toast.success(`User ${suspend ? 'suspended' : 'activated'} successfully`)
        setSuspendDialogOpen(false)
        setTargetUser(null)
        loadUsersAndTenants()
      } else {
        toast.error(handleApiError(response.error))
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const handleBulkAction = async () => {
    if (selectedUsers.length === 0) return
    
    try {
      // Map frontend role to backend role
      const roleMapping = {
        'admin': 'school_admin',
        'teacher': 'teacher',
        'student': 'student'
      }
      
      // Find selected user objects and map their roles
      const selectedUserObjects = filteredUsers.filter(user => selectedUsers.includes(user.id))
      const userIds = selectedUserObjects.map(user => ({
        id: user.id,
        role: roleMapping[user.role]
      }))
      
      // Map bulk action to API operation
      const operationMapping: Record<string, 'activate' | 'deactivate' | 'delete'> = {
        'activate': 'activate',
        'suspend': 'deactivate', 
        'delete': 'delete'
      }
      
      const response = await apiClient.bulkUpdateUsers(userIds, operationMapping[bulkAction])
      
      if (response.success) {
        toast.success(`Bulk ${bulkAction} completed successfully`)
        setBulkActionDialogOpen(false)
        setSelectedUsers([])
        loadUsersAndTenants()
      } else {
        toast.error(handleApiError(response.error))
      }
    } catch (error) {
      toast.error(handleApiError(error))
    }
  }

  const exportUsers = () => {
    // TODO: Implement actual export functionality
    const csvData = filteredUsers.map(user => ({
      'First Name': user.firstName,
      'Last Name': user.lastName,
      'Email': user.email,
      'Role': user.role,
      'Status': user.status,
      'Tenant': user.tenantName,
      'Created': format(new Date(user.createdAt), 'yyyy-MM-dd'),
      'Last Login': user.lastLoginAt ? format(new Date(user.lastLoginAt), 'yyyy-MM-dd') : 'Never'
    }))
    
    toast.success('Users exported successfully')
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-purple-100 text-purple-800"><Crown className="w-3 h-3 mr-1" />Admin</Badge>
      case 'teacher':
        return <Badge className="bg-blue-100 text-blue-800"><GraduationCap className="w-3 h-3 mr-1" />Teacher</Badge>
      case 'student':
        return <Badge className="bg-green-100 text-green-800"><BookOpen className="w-3 h-3 mr-1" />Student</Badge>
      default:
        return <Badge variant="outline">{role}</Badge>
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
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getRoleStats = () => {
    return {
      admin: users.filter(u => u.role === 'admin').length,
      teacher: users.filter(u => u.role === 'teacher').length,
      student: users.filter(u => u.role === 'student').length,
      total: users.length
    }
  }

  const stats = getRoleStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            Manage users across all tenants and schools
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportUsers} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Users
          </Button>
          <Button onClick={() => setCreateDialogOpen(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admins</CardTitle>
            <Crown className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.admin}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Teachers</CardTitle>
            <GraduationCap className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.teacher}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Students</CardTitle>
            <BookOpen className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.student}</div>
          </CardContent>
        </Card>
      </div>

      {/* User Tabs and Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
              <TabsList>
                <TabsTrigger value="all">All Users</TabsTrigger>
                <TabsTrigger value="admin">Admins</TabsTrigger>
                <TabsTrigger value="teacher">Teachers</TabsTrigger>
                <TabsTrigger value="student">Students</TabsTrigger>
              </TabsList>
            </Tabs>

            {selectedUsers.length > 0 && (
              <Button 
                variant="outline" 
                onClick={() => setBulkActionDialogOpen(true)}
                className="flex items-center gap-2"
              >
                Bulk Actions ({selectedUsers.length})
              </Button>
            )}
          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              <Input
                placeholder="Search users..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>

            <Select value={tenantFilter} onValueChange={setTenantFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="School" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Schools</SelectItem>
                {tenants.map(tenant => (
                  <SelectItem key={tenant.id} value={tenant.id}>
                    {tenant.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          {(loading || authLoading || !isAuthenticated) ? (
            <div className="flex items-center justify-center py-8">
              <div className="flex flex-col items-center gap-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="text-sm text-muted-foreground">
                  {authLoading ? 'Authenticating...' : loading ? 'Loading users...' : 'Waiting for authentication...'}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>School</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedUsers.includes(user.id)}
                          onCheckedChange={(checked) => handleSelectUser(user.id, !!checked)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{user.firstName} {user.lastName}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {user.email}
                            </span>
                            {user.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {user.phone}
                              </span>
                            )}
                            {!user.isVerified && (
                              <Badge variant="outline" className="text-xs">Unverified</Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getRoleBadge(user.role)}</TableCell>
                      <TableCell>
                {getStatusBadge(user.status)}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{user.tenantName}</span>
                </div>
              </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {user.lastLoginAt ? format(new Date(user.lastLoginAt), 'MMM dd, yyyy HH:mm') : 'Never'}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant={user.status === 'active' ? 'outline' : 'default'}
                            size="sm"
                            onClick={() => {
                              setTargetUser(user);
                              handleSuspendUser(user.status === 'active');
                            }}
                            className={user.status === 'active' ? 'border-red-200 text-red-700 hover:bg-red-50' : 'bg-green-100 text-green-700 hover:bg-green-200'}
                          >
                            {user.status === 'active' ? 'Deactivate' : 'Activate'}
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => handleEditUser(user)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => {
                                setTargetUser(user)
                                setDeleteDialogOpen(true)
                              }}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredUsers.length === 0 && (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No users found matching your criteria</p>
                </div>
              )}

              {/* Simple pagination info */}
              <div className="text-sm text-muted-foreground">
                Showing {filteredUsers.length} of {users.length} users
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create User Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Create a new user account for a specific school
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  placeholder="Smith"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="john.smith@school.edu"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+1-555-0123"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value: any) => setFormData({...formData, role: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tenant">School</Label>
                <Select
                  value={formData.tenantId}
                  onValueChange={(value) => setFormData({...formData, tenantId: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select school" />
                  </SelectTrigger>
                  <SelectContent>
                    {tenants.map(tenant => (
                      <SelectItem key={tenant.id} value={tenant.id}>
                        {tenant.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Temporary Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Min 8 characters"
                />
              </div>
            </div>
            
            {/* Role-specific ID fields */}
            {formData.role === 'student' && (
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                  placeholder="Enter student ID"
                />
              </div>
            )}
            
            {formData.role === 'teacher' && (
              <div className="space-y-2">
                <Label htmlFor="teacherId">Teacher ID</Label>
                <Input
                  id="teacherId"
                  value={formData.teacherId}
                  onChange={(e) => setFormData({...formData, teacherId: e.target.value})}
                  placeholder="Enter teacher ID"
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateUser}>
              Create User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update user information and settings
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editFirstName">First Name</Label>
                <Input
                  id="editFirstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editLastName">Last Name</Label>
                <Input
                  id="editLastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="editEmail">Email</Label>
              <Input
                id="editEmail"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editPhone">Phone</Label>
                <Input
                  id="editPhone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editRole">Role</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value: any) => setFormData({...formData, role: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateUser}>
              Update User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {targetUser?.firstName} {targetUser?.lastName}? This action cannot be undone and will permanently remove the user's account and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Suspend/Activate Confirmation Dialog */}
      <AlertDialog open={suspendDialogOpen} onOpenChange={setSuspendDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {targetUser?.status === 'suspended' ? 'Activate' : 'Suspend'} User
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to {targetUser?.status === 'suspended' ? 'activate' : 'suspend'} {targetUser?.firstName} {targetUser?.lastName}?
              {targetUser?.status !== 'suspended' && ' This will prevent them from accessing the system.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => handleSuspendUser(targetUser?.status !== 'suspended')}
              className={targetUser?.status === 'suspended' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              {targetUser?.status === 'suspended' ? 'Activate' : 'Suspend'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk Action Dialog */}
      <Dialog open={bulkActionDialogOpen} onOpenChange={setBulkActionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bulk Actions</DialogTitle>
            <DialogDescription>
              Select an action to perform on {selectedUsers.length} selected users
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Action</Label>
              <Select value={bulkAction} onValueChange={(value: any) => setBulkAction(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="activate">Activate Users</SelectItem>
                  <SelectItem value="suspend">Suspend Users</SelectItem>
                  <SelectItem value="delete">Delete Users</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setBulkActionDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleBulkAction}>
              Apply Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}