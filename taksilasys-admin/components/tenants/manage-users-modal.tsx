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
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Users, 
  UserPlus, 
  Search, 
  MoreHorizontal, 
  Loader2, 
  AlertTriangle,
  UserCheck,
  UserX,
  Mail,
  Shield,
  GraduationCap,
  BookOpen
} from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"
import type { School } from "@/lib/backend-api"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'teacher' | 'student' | 'parent'
  isActive: boolean
  lastLogin?: string
  createdAt: string
}

interface ManageUsersModalProps {
  school: School | null
  isOpen: boolean
  onClose: () => void
}

const roleColors = {
  admin: "bg-red-100 text-red-800",
  teacher: "bg-blue-100 text-blue-800",
  student: "bg-green-100 text-green-800",
  parent: "bg-purple-100 text-purple-800"
}

const roleIcons = {
  admin: Shield,
  teacher: GraduationCap,
  student: BookOpen,
  parent: Users
}

export const ManageUsersModal: React.FC<ManageUsersModalProps> = ({
  school,
  isOpen,
  onClose
}) => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [stats, setStats] = useState({
    total: 0,
    admins: 0,
    teachers: 0,
    students: 0,
    parents: 0,
    active: 0
  })

  const { toast } = useToast()

  // Mock data - in real implementation, this would fetch from API
  useEffect(() => {
    if (school && isOpen) {
      fetchUsers()
    }
  }, [school, isOpen])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      // This would be replaced with actual API call
      // const response = await backendApi.getUsersByTenant(school.tenantId)
      
      // Mock data for demonstration
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      
      const mockUsers: User[] = [
        {
          id: '1',
          email: 'admin@' + school?.name + '.edu',
          firstName: 'John',
          lastName: 'Doe',
          role: 'admin',
          isActive: true,
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          email: 'teacher1@' + school?.name + '.edu',
          firstName: 'Jane',
          lastName: 'Smith',
          role: 'teacher',
          isActive: true,
          lastLogin: new Date().toISOString(),
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          email: 'student1@' + school?.name + '.edu',
          firstName: 'Bob',
          lastName: 'Johnson',
          role: 'student',
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          email: 'parent1@gmail.com',
          firstName: 'Alice',
          lastName: 'Johnson',
          role: 'parent',
          isActive: false,
          createdAt: new Date().toISOString()
        }
      ]

      setUsers(mockUsers)
      
      // Calculate stats
      const stats = {
        total: mockUsers.length,
        admins: mockUsers.filter(u => u.role === 'admin').length,
        teachers: mockUsers.filter(u => u.role === 'teacher').length,
        students: mockUsers.filter(u => u.role === 'student').length,
        parents: mockUsers.filter(u => u.role === 'parent').length,
        active: mockUsers.filter(u => u.isActive).length
      }
      setStats(stats)

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch users",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleUserAction = async (userId: string, action: string) => {
    try {
      // This would make actual API calls
      switch (action) {
        case 'activate':
          setUsers(prev => prev.map(u => u.id === userId ? { ...u, isActive: true } : u))
          break
        case 'deactivate':
          setUsers(prev => prev.map(u => u.id === userId ? { ...u, isActive: false } : u))
          break
        case 'reset-password':
          // Would trigger password reset email
          break
        case 'delete':
          setUsers(prev => prev.filter(u => u.id !== userId))
          break
      }
      
      toast({
        title: "Success",
        description: `User ${action} completed successfully`
      })
      
      // Recalculate stats
      const updatedStats = {
        total: users.length,
        admins: users.filter(u => u.role === 'admin').length,
        teachers: users.filter(u => u.role === 'teacher').length,
        students: users.filter(u => u.role === 'student').length,
        parents: users.filter(u => u.role === 'parent').length,
        active: users.filter(u => u.isActive).length
      }
      setStats(updatedStats)
      
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${action} user`,
        variant: "destructive"
      })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    
    return matchesSearch && matchesRole
  })

  if (!school) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Manage Users - {school.displayName}
          </DialogTitle>
          <DialogDescription>
            View and manage all users for {school.displayName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-gray-500" />
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-gray-500">Total</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-red-500" />
                <p className="text-2xl font-bold">{stats.admins}</p>
                <p className="text-xs text-gray-500">Admins</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <GraduationCap className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                <p className="text-2xl font-bold">{stats.teachers}</p>
                <p className="text-xs text-gray-500">Teachers</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <BookOpen className="h-6 w-6 mx-auto mb-2 text-green-500" />
                <p className="text-2xl font-bold">{stats.students}</p>
                <p className="text-xs text-gray-500">Students</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-purple-500" />
                <p className="text-2xl font-bold">{stats.parents}</p>
                <p className="text-xs text-gray-500">Parents</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <UserCheck className="h-6 w-6 mx-auto mb-2 text-emerald-500" />
                <p className="text-2xl font-bold">{stats.active}</p>
                <p className="text-xs text-gray-500">Active</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                  <SelectItem value="teacher">Teachers</SelectItem>
                  <SelectItem value="student">Students</SelectItem>
                  <SelectItem value="parent">Parents</SelectItem>
                </SelectContent>
              </Select>
              
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </div>
          </div>

          {/* Users Table */}
          <Card>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-8 text-center">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                  <p>Loading users...</p>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No users found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => {
                      const RoleIcon = roleIcons[user.role]
                      return (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                <RoleIcon className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="font-medium">
                                  {user.firstName} {user.lastName}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {user.email}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={roleColors[user.role]}>
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {user.isActive ? (
                              <Badge className="bg-green-100 text-green-800">
                                Active
                              </Badge>
                            ) : (
                              <Badge className="bg-gray-100 text-gray-800">
                                Inactive
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(user.createdAt)}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Mail className="mr-2 h-4 w-4" />
                                  Send Message
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                {user.isActive ? (
                                  <DropdownMenuItem 
                                    onClick={() => handleUserAction(user.id, 'deactivate')}
                                  >
                                    <UserX className="mr-2 h-4 w-4" />
                                    Deactivate
                                  </DropdownMenuItem>
                                ) : (
                                  <DropdownMenuItem 
                                    onClick={() => handleUserAction(user.id, 'activate')}
                                  >
                                    <UserCheck className="mr-2 h-4 w-4" />
                                    Activate
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem 
                                  onClick={() => handleUserAction(user.id, 'reset-password')}
                                >
                                  Reset Password
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  className="text-red-600"
                                  onClick={() => handleUserAction(user.id, 'delete')}
                                >
                                  Delete User
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}