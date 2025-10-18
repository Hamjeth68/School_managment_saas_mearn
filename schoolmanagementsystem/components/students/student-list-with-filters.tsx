"use client"

import { useState, useMemo } from "react"
import { useForm } from "react-hook-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  CalendarIcon,
  X,
  BookOpen,
  DollarSign,
  Users,
} from "lucide-react"
import { format } from "date-fns"
import { useAuthStore } from "@/lib/store/auth-store"
import { usePermissions } from "@/lib/auth/permissions"
import type { Student, StudentFilters } from "@/types/student"
import { toast } from "sonner"

interface FilterPreset {
  id: string
  name: string
  filters: StudentFilters
}

const DEFAULT_FILTER_PRESETS: FilterPreset[] = [
  {
    id: "all-active",
    name: "All Active Students",
    filters: { status: "active" },
  },
  {
    id: "fee-pending",
    name: "Fee Pending",
    filters: { feeStatus: "pending" },
  },
  {
    id: "low-attendance",
    name: "Low Attendance",
    filters: { attendanceThreshold: 85 },
  },
  {
    id: "new-admissions",
    name: "New Admissions",
    filters: {
      dateRange: {
        from: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
        to: new Date(),
      },
    },
  },
]

export function StudentListWithFilters() {
  const { user } = useAuthStore()
  const { hasPermission } = usePermissions(user?.role || "student")
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<StudentFilters>({})
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [selectedPreset, setSelectedPreset] = useState<string>("")
  const [savedPresets, setSavedPresets] = useState<FilterPreset[]>(DEFAULT_FILTER_PRESETS)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})

  // Mock data for development
  const mockStudents: Student[] = [
    {
      id: "1",
      studentId: "STU001",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1234567890",
      dateOfBirth: new Date("2005-06-15"),
      gender: "male",
      nationality: "American",
      religion: "Christian",
      category: "general",
      address: {
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
      },
      parentInfo: {
        fatherName: "Robert Doe",
        fatherPhone: "+1234567891",
        fatherEmail: "robert.doe@example.com",
        fatherOccupation: "Engineer",
        motherName: "Jane Doe",
        motherPhone: "+1234567892",
        motherEmail: "jane.doe@example.com",
        motherOccupation: "Teacher",
        guardianPhone: "+1234567891",
        guardianEmail: "robert.doe@example.com",
      },
      academicInfo: {
        grade: "10th",
        section: "A",
        rollNumber: "001",
        admissionDate: new Date("2020-04-01"),
        admissionNumber: "ADM001",
        status: "active",
        academicYear: "2024-25",
      },
      tags: ["honor_student", "sports"],
      feeInfo: {
        totalFee: 50000,
        paidAmount: 35000,
        pendingAmount: 15000,
        dueDate: new Date("2024-12-31"),
        status: "partial",
      },
      documents: [],
      tenantId: "tenant1",
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "admin",
      lastModifiedBy: "admin",
    },
    {
      id: "2",
      studentId: "STU002",
      firstName: "Sarah",
      lastName: "Smith",
      email: "sarah.smith@example.com",
      phone: "+1234567893",
      dateOfBirth: new Date("2006-03-22"),
      gender: "female",
      nationality: "American",
      religion: "Christian",
      category: "general",
      address: {
        street: "456 Oak Ave",
        city: "Los Angeles",
        state: "CA",
        zipCode: "90210",
        country: "USA",
      },
      parentInfo: {
        fatherName: "Michael Smith",
        fatherPhone: "+1234567894",
        fatherEmail: "michael.smith@example.com",
        fatherOccupation: "Doctor",
        motherName: "Lisa Smith",
        motherPhone: "+1234567895",
        motherEmail: "lisa.smith@example.com",
        motherOccupation: "Nurse",
        guardianPhone: "+1234567894",
        guardianEmail: "michael.smith@example.com",
      },
      academicInfo: {
        grade: "9th",
        section: "B",
        rollNumber: "002",
        admissionDate: new Date("2021-04-01"),
        admissionNumber: "ADM002",
        status: "active",
        academicYear: "2024-25",
      },
      tags: ["arts", "debate"],
      feeInfo: {
        totalFee: 50000,
        paidAmount: 50000,
        pendingAmount: 0,
        dueDate: new Date("2024-12-31"),
        status: "paid",
      },
      documents: [],
      tenantId: "tenant1",
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "admin",
      lastModifiedBy: "admin",
    },
  ]

  // Use mock data instead of API calls for now
  const studentsData = { data: mockStudents, total: mockStudents.length }
  const isLoading = false
  const searchResults = searchQuery
    ? {
        data: mockStudents.filter(
          (s) =>
            s.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.studentId.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      }
    : null
  const filterOptions = {
    grades: ["9th", "10th", "11th", "12th"],
    sections: ["A", "B", "C"],
    statuses: ["active", "inactive", "graduated"],
    tags: ["honor_student", "sports", "arts", "debate", "science_club", "music", "drama"],
  }

  const form = useForm<StudentFilters>({
    defaultValues: filters,
  })

  const students = useMemo(() => {
    if (searchQuery && searchResults) {
      return searchResults.data || []
    }
    return studentsData?.data || []
  }, [searchQuery, searchResults])

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return students.slice(startIndex, startIndex + pageSize)
  }, [students, currentPage, pageSize])

  const totalPages = Math.ceil(students.length / pageSize)

  const handleFilterChange = (newFilters: StudentFilters) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  const handleApplyFilters = (data: StudentFilters) => {
    handleFilterChange(data)
    setShowFilters(false)
  }

  const handleClearFilters = () => {
    const clearedFilters = {}
    setFilters(clearedFilters)
    form.reset(clearedFilters)
    setSearchQuery("")
    setCurrentPage(1)
  }

  const handleSelectStudent = (studentId: string, selected: boolean) => {
    if (selected) {
      setSelectedStudents((prev) => [...prev, studentId])
    } else {
      setSelectedStudents((prev) => prev.filter((id) => id !== studentId))
    }
  }

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedStudents(paginatedStudents.map((s) => s.id))
    } else {
      setSelectedStudents([])
    }
  }

  const handleBulkAction = async (action: "update" | "delete" | "export", data?: any) => {
    if (!hasPermission("students", action)) {
      toast.error("You don't have permission to perform bulk operations")
      return
    }

    try {
      switch (action) {
        case "update":
          // Mock bulk update
          toast.success(`Updated ${selectedStudents.length} students`)
          break
        case "delete":
          // Mock bulk delete
          toast.success(`Deleted ${selectedStudents.length} students`)
          break
        case "export":
          // Mock export
          toast.success("Export started. You'll receive a download link shortly.")
          break
      }
      setSelectedStudents([])
    } catch (error: any) {
      toast.error(error.message || `Failed to ${action} students`)
    }
  }

  const handleSavePreset = () => {
    const name = prompt("Enter preset name:")
    if (name && name.trim()) {
      const newPreset: FilterPreset = {
        id: `preset-${Date.now()}`,
        name: name.trim(),
        filters: { ...filters, search: searchQuery },
      }
      setSavedPresets((prev) => [...prev, newPreset])
      toast.success("Filter preset saved")
    }
  }

  const handleLoadPreset = (preset: FilterPreset) => {
    setFilters(preset.filters)
    form.reset(preset.filters)
    if (preset.filters.search) {
      setSearchQuery(preset.filters.search)
    }
    setCurrentPage(1)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      case "graduated":
        return "bg-blue-100 text-blue-800"
      case "transferred":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getFeeStatusColor = (student: Student) => {
    const { paidAmount, totalFee } = student.feeInfo
    const percentage = (paidAmount / totalFee) * 100

    if (percentage >= 100) return "bg-green-100 text-green-800"
    if (percentage >= 50) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  if (!hasPermission("students", "read")) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">You don't have permission to view students.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search students by name, ID, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap gap-2">
              <Sheet open={showFilters} onOpenChange={setShowFilters}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filters
                    {Object.keys(filters).length > 0 && (
                      <Badge variant="secondary" className="ml-2">
                        {Object.keys(filters).length}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-[400px] sm:w-[540px]">
                  <SheetHeader>
                    <SheetTitle>Filter Students</SheetTitle>
                    <SheetDescription>Apply filters to find specific students</SheetDescription>
                  </SheetHeader>

                  <form onSubmit={form.handleSubmit(handleApplyFilters)} className="space-y-6 mt-6">
                    {/* Quick Presets */}
                    <div className="space-y-2">
                      <Label>Quick Filters</Label>
                      <div className="flex flex-wrap gap-2">
                        {savedPresets.map((preset) => (
                          <Button
                            key={preset.id}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleLoadPreset(preset)}
                          >
                            {preset.name}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Academic Filters */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Grade</Label>
                        <Select {...form.register("grade")}>
                          <SelectTrigger>
                            <SelectValue placeholder="All grades" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All grades</SelectItem>
                            {filterOptions?.grades.map((grade) => (
                              <SelectItem key={grade} value={grade}>
                                {grade}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Section</Label>
                        <Select {...form.register("section")}>
                          <SelectTrigger>
                            <SelectValue placeholder="All sections" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All sections</SelectItem>
                            {filterOptions?.sections.map((section) => (
                              <SelectItem key={section} value={section}>
                                {section}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Status Filters */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Status</Label>
                        <Select {...form.register("status")}>
                          <SelectTrigger>
                            <SelectValue placeholder="All statuses" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All statuses</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="suspended">Suspended</SelectItem>
                            <SelectItem value="graduated">Graduated</SelectItem>
                            <SelectItem value="transferred">Transferred</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Fee Status</Label>
                        <Select {...form.register("feeStatus")}>
                          <SelectTrigger>
                            <SelectValue placeholder="All fee statuses" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All fee statuses</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="overdue">Overdue</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Attendance Filter */}
                    <div className="space-y-2">
                      <Label>Minimum Attendance (%)</Label>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        {...form.register("attendanceThreshold", { valueAsNumber: true })}
                        placeholder="e.g., 85"
                      />
                    </div>

                    {/* Tags Filter */}
                    <div className="space-y-2">
                      <Label>Tags</Label>
                      <div className="flex flex-wrap gap-2">
                        {filterOptions?.tags?.map((tag) => (
                          <div key={tag} className="flex items-center space-x-2">
                            <Checkbox
                              id={`tag-${tag}`}
                              checked={filters.tags?.includes(tag)}
                              onCheckedChange={(checked) => {
                                const currentTags = filters.tags || []
                                const newTags = checked ? [...currentTags, tag] : currentTags.filter((t) => t !== tag)
                                setFilters((prev) => ({ ...prev, tags: newTags }))
                              }}
                            />
                            <Label htmlFor={`tag-${tag}`} className="text-sm">
                              {tag}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Date Range Filter */}
                    <div className="space-y-2">
                      <Label>Admission Date Range</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {filters.dateRange?.from ? format(filters.dateRange.from, "PPP") : "From"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={filters.dateRange?.from}
                              onSelect={(date) =>
                                setFilters((prev) => ({
                                  ...prev,
                                  dateRange: { ...prev.dateRange, from: date },
                                }))
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>

                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {filters.dateRange?.to ? format(filters.dateRange.to, "PPP") : "To"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={filters.dateRange?.to}
                              onSelect={(date) =>
                                setFilters((prev) => ({
                                  ...prev,
                                  dateRange: { ...prev.dateRange, to: date },
                                }))
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <div className="space-x-2">
                        <Button type="button" variant="outline" onClick={handleClearFilters}>
                          Clear All
                        </Button>
                        <Button type="button" variant="outline" onClick={handleSavePreset}>
                          Save Preset
                        </Button>
                      </div>
                      <Button type="submit">Apply Filters</Button>
                    </div>
                  </form>
                </SheetContent>
              </Sheet>

              {Object.keys(filters).length > 0 && (
                <Button variant="outline" size="sm" onClick={handleClearFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => handleBulkAction("export", { format: "csv" })}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          {/* Active Filters Display */}
          {Object.keys(filters).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {filters.grade && <Badge variant="secondary">Grade: {filters.grade}</Badge>}
              {filters.section && <Badge variant="secondary">Section: {filters.section}</Badge>}
              {filters.status && <Badge variant="secondary">Status: {filters.status}</Badge>}
              {filters.feeStatus && <Badge variant="secondary">Fee: {filters.feeStatus}</Badge>}
              {filters.attendanceThreshold && (
                <Badge variant="secondary">Attendance: ≥{filters.attendanceThreshold}%</Badge>
              )}
              {filters.tags && filters.tags.length > 0 && (
                <Badge variant="secondary">Tags: {filters.tags.join(", ")}</Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedStudents.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedStudents.length === paginatedStudents.length}
                  onCheckedChange={handleSelectAll}
                />
                <span className="text-sm font-medium">
                  {selectedStudents.length} student{selectedStudents.length !== 1 ? "s" : ""} selected
                </span>
              </div>

              <div className="flex space-x-2">
                {hasPermission("students", "update") && (
                  <Button variant="outline" size="sm">
                    Bulk Edit
                  </Button>
                )}
                <Button variant="outline" size="sm" onClick={() => handleBulkAction("export", { format: "csv" })}>
                  Export Selected
                </Button>
                {hasPermission("students", "delete") && (
                  <Button variant="destructive" size="sm" onClick={() => handleBulkAction("delete")}>
                    Delete Selected
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Students Table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Students ({students.length})</CardTitle>
              <CardDescription>
                {isLoading ? "Loading..." : `Showing ${paginatedStudents.length} of ${students.length} students`}
              </CardDescription>
            </div>

            <div className="flex items-center space-x-2">
              <Label>Show:</Label>
              <Select value={pageSize.toString()} onValueChange={(value) => setPageSize(Number(value))}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedStudents.length === paginatedStudents.length && paginatedStudents.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Grade & Section</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Fee Status</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedStudents.includes(student.id)}
                        onCheckedChange={(checked) => handleSelectStudent(student.id, checked as boolean)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={student.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {student.firstName[0]}
                            {student.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {student.firstName} {student.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">{student.studentId}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{student.academicInfo.grade}</div>
                        <div className="text-sm text-muted-foreground">Section {student.academicInfo.section}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(student.academicInfo.status)}>
                        {student.academicInfo.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getFeeStatusColor(student)}>
                        ₹{student.feeInfo.paidAmount.toLocaleString()} / ₹{student.feeInfo.totalFee.toLocaleString()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{student.email}</div>
                        <div className="text-muted-foreground">{student.parentInfo.guardianPhone}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem asChild>
                            <Link href={`/students/${student.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          {hasPermission("students", "update") && (
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Student
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <BookOpen className="mr-2 h-4 w-4" />
                            View Performance
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <DollarSign className="mr-2 h-4 w-4" />
                            Fee Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Users className="mr-2 h-4 w-4" />
                            Parent Contact
                          </DropdownMenuItem>
                          {hasPermission("students", "delete") && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Student
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between space-x-2 py-4">
              <div className="text-sm text-muted-foreground">
                Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, students.length)} of{" "}
                {students.length} results
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    )
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
