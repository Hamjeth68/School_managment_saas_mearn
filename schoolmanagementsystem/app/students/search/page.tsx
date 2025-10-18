"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StudentService } from "@/lib/services/student-service"
import { Search, Eye, Edit, Download, Users, SlidersHorizontal, X } from "lucide-react"
import type { Student, StudentSearchFilters } from "@/types/student"

export default function StudentSearchPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<StudentSearchFilters>({
    grade: "",
    section: "",
    status: "",
    feeStatus: "",
    hasTransport: undefined,
    hasHostel: undefined,
  })
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("name")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  useEffect(() => {
    loadStudents()
  }, [])

  const loadStudents = async () => {
    setLoading(true)
    try {
      const { students: data } = await StudentService.getStudents()
      setStudents(data)
    } catch (error) {
      console.error("Error loading students:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredAndSortedStudents = useMemo(() => {
    let result = [...students]

    // Apply search term
    if (searchTerm) {
      const search = searchTerm.toLowerCase()
      result = result.filter(
        (student) =>
          student.firstName.toLowerCase().includes(search) ||
          student.lastName.toLowerCase().includes(search) ||
          student.studentId.toLowerCase().includes(search) ||
          student.email.toLowerCase().includes(search) ||
          student.parentInfo.guardianName.toLowerCase().includes(search) ||
          student.parentInfo.guardianPhone.includes(search),
      )
    }

    // Apply filters
    if (filters.grade) {
      result = result.filter((student) => student.academicInfo.grade === filters.grade)
    }
    if (filters.section) {
      result = result.filter((student) => student.academicInfo.section === filters.section)
    }
    if (filters.status) {
      result = result.filter((student) => student.academicInfo.status === filters.status)
    }
    if (filters.feeStatus) {
      result = result.filter((student) => {
        const isPending = student.feeInfo.pendingAmount > 0
        return filters.feeStatus === "pending" ? isPending : !isPending
      })
    }
    if (filters.hasTransport !== undefined) {
      result = result.filter((student) => !!student.transportInfo === filters.hasTransport)
    }
    if (filters.hasHostel !== undefined) {
      result = result.filter((student) => !!student.hostelInfo === filters.hasHostel)
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue: any, bValue: any

      switch (sortBy) {
        case "name":
          aValue = `${a.firstName} ${a.lastName}`
          bValue = `${b.firstName} ${b.lastName}`
          break
        case "studentId":
          aValue = a.studentId
          bValue = b.studentId
          break
        case "grade":
          aValue = Number.parseInt(a.academicInfo.grade)
          bValue = Number.parseInt(b.academicInfo.grade)
          break
        case "admissionDate":
          aValue = new Date(a.academicInfo.admissionDate)
          bValue = new Date(b.academicInfo.admissionDate)
          break
        case "feesPending":
          aValue = a.feeInfo.pendingAmount
          bValue = b.feeInfo.pendingAmount
          break
        default:
          aValue = a.firstName
          bValue = b.firstName
      }

      if (sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    return result
  }, [students, searchTerm, filters, sortBy, sortOrder])

  const updateFilter = (key: keyof StudentSearchFilters, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }))

    // Update active filters
    if (value && value !== "") {
      setActiveFilters((prev) => [...prev.filter((f) => !f.startsWith(key)), `${key}:${value}`])
    } else {
      setActiveFilters((prev) => prev.filter((f) => !f.startsWith(key)))
    }
  }

  const clearAllFilters = () => {
    setFilters({
      grade: "",
      section: "",
      status: "",
      feeStatus: "",
      hasTransport: undefined,
      hasHostel: undefined,
    })
    setActiveFilters([])
    setSearchTerm("")
  }

  const removeFilter = (filterToRemove: string) => {
    const [key] = filterToRemove.split(":")
    updateFilter(key as keyof StudentSearchFilters, "")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200"
      case "inactive":
        return "bg-red-100 text-red-800 border-red-200"
      case "graduated":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "transferred":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const uniqueGrades = Array.from(new Set(students.map((s) => s.academicInfo.grade))).sort()
  const uniqueSections = Array.from(new Set(students.map((s) => s.academicInfo.section))).sort()

  if (loading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading students...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Advanced Student Search</h1>
          <p className="text-muted-foreground">Search and filter students with advanced criteria</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Results
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filters</CardTitle>
          <CardDescription>Use advanced search and filtering options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, student ID, email, parent name, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 text-base"
            />
          </div>

          {/* Filter Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <div className="space-y-2">
              <Label>Grade</Label>
              <Select
                value={filters.grade}
                onValueChange={(value) => updateFilter("grade", value === "all" ? "" : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All grades" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  {uniqueGrades.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      Grade {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Section</Label>
              <Select
                value={filters.section}
                onValueChange={(value) => updateFilter("section", value === "all" ? "" : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All sections" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  {uniqueSections.map((section) => (
                    <SelectItem key={section} value={section}>
                      Section {section}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={filters.status}
                onValueChange={(value) => updateFilter("status", value === "all" ? "" : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="graduated">Graduated</SelectItem>
                  <SelectItem value="transferred">Transferred</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Fee Status</Label>
              <Select
                value={filters.feeStatus}
                onValueChange={(value) => updateFilter("feeStatus", value === "all" ? "" : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Sort By</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Name" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="studentId">Student ID</SelectItem>
                  <SelectItem value="grade">Grade</SelectItem>
                  <SelectItem value="admissionDate">Admission Date</SelectItem>
                  <SelectItem value="feesPending">Fees Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Order</Label>
              <Select value={sortOrder} onValueChange={(value: "asc" | "desc") => setSortOrder(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Ascending" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="asc">Ascending</SelectItem>
                  <SelectItem value="desc">Descending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="space-y-4">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has-transport"
                  checked={filters.hasTransport === true}
                  onCheckedChange={(checked) => updateFilter("hasTransport", checked ? true : undefined)}
                />
                <Label htmlFor="has-transport">Has Transport</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has-hostel"
                  checked={filters.hasHostel === true}
                  onCheckedChange={(checked) => updateFilter("hasHostel", checked ? true : undefined)}
                />
                <Label htmlFor="has-hostel">Has Hostel</Label>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="space-y-2">
              <Label>Active Filters</Label>
              <div className="flex flex-wrap gap-2">
                {activeFilters.map((filter) => (
                  <Badge key={filter} variant="secondary" className="flex items-center gap-1">
                    {filter.replace(":", ": ")}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-transparent"
                      onClick={() => removeFilter(filter)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
                <Button variant="outline" size="sm" onClick={clearAllFilters}>
                  Clear All
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Summary */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{filteredAndSortedStudents.length} students found</span>
              </div>
              {searchTerm && <span className="text-sm text-muted-foreground">for "{searchTerm}"</span>}
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Save Search
              </Button>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export Results
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Tabs defaultValue="grid" className="space-y-4">
        <TabsList>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
        </TabsList>

        <TabsContent value="grid" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAndSortedStudents.map((student) => (
              <Card key={student.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                      <AvatarFallback>
                        {student.firstName.charAt(0)}
                        {student.lastName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">
                        {student.firstName} {student.lastName}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">{student.studentId}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Grade:</span>
                      <span className="font-medium">
                        {student.academicInfo.grade}-{student.academicInfo.section}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Roll No:</span>
                      <span className="font-medium">{student.academicInfo.rollNumber}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Parent:</span>
                      <span className="font-medium truncate">{student.parentInfo.guardianName}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Badge className={getStatusColor(student.academicInfo.status)} variant="outline">
                      {student.academicInfo.status}
                    </Badge>
                    {student.feeInfo.pendingAmount > 0 && (
                      <Badge variant="destructive">₹{(student.feeInfo.pendingAmount / 1000).toFixed(0)}k due</Badge>
                    )}
                  </div>

                  <div className="flex items-center space-x-1">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Eye className="mr-1 h-3 w-3" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Edit className="mr-1 h-3 w-3" />
                      Edit
                    </Button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                    <span>Contact: {student.parentInfo.guardianPhone}</span>
                    <div className="flex space-x-1">
                      {student.transportInfo && (
                        <Badge variant="outline" className="text-xs">
                          T
                        </Badge>
                      )}
                      {student.hostelInfo && (
                        <Badge variant="outline" className="text-xs">
                          H
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <div className="space-y-2">
            {filteredAndSortedStudents.map((student) => (
              <Card key={student.id} className="hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                        <AvatarFallback className="text-xs">
                          {student.firstName.charAt(0)}
                          {student.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">
                          {student.firstName} {student.lastName}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{student.studentId}</span>
                          <span>
                            Grade {student.academicInfo.grade}-{student.academicInfo.section}
                          </span>
                          <span>Roll {student.academicInfo.rollNumber}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <Badge className={getStatusColor(student.academicInfo.status)} variant="outline">
                          {student.academicInfo.status}
                        </Badge>
                        {student.feeInfo.pendingAmount > 0 && (
                          <div className="text-sm text-destructive mt-1">
                            ₹{(student.feeInfo.pendingAmount / 1000).toFixed(0)}k pending
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="table" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="p-4 font-medium">Student</th>
                      <th className="p-4 font-medium">ID</th>
                      <th className="p-4 font-medium">Grade</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Parent</th>
                      <th className="p-4 font-medium">Fees</th>
                      <th className="p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAndSortedStudents.map((student) => (
                      <tr key={student.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                              <AvatarFallback className="text-xs">
                                {student.firstName.charAt(0)}
                                {student.lastName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">
                                {student.firstName} {student.lastName}
                              </p>
                              <p className="text-sm text-muted-foreground">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-sm">{student.studentId}</td>
                        <td className="p-4">
                          <span className="font-medium">
                            {student.academicInfo.grade}-{student.academicInfo.section}
                          </span>
                          <div className="text-sm text-muted-foreground">Roll {student.academicInfo.rollNumber}</div>
                        </td>
                        <td className="p-4">
                          <Badge className={getStatusColor(student.academicInfo.status)} variant="outline">
                            {student.academicInfo.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-medium">{student.parentInfo.guardianName}</p>
                            <p className="text-sm text-muted-foreground">{student.parentInfo.guardianPhone}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          {student.feeInfo.pendingAmount > 0 ? (
                            <span className="text-destructive font-medium">
                              ₹{(student.feeInfo.pendingAmount / 1000).toFixed(0)}k
                            </span>
                          ) : (
                            <span className="text-green-600 font-medium">Paid</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-1">
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {filteredAndSortedStudents.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              <Search className="mx-auto h-12 w-12 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No students found</h3>
              <p>No students match your search criteria. Try adjusting your filters.</p>
            </div>
            <Button onClick={clearAllFilters}>Clear All Filters</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
