"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { StudentService } from "@/lib/services/student-service"
import { StudentProfileView } from "@/components/students/student-profile-view"
import { Search, Filter, Eye, UserPlus, Download } from "lucide-react"
import type { Student } from "@/types/student"

function getStatusColor(status: string) {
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

export default function StudentProfilesPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGrade, setSelectedGrade] = useState("all")
  const [selectedSection, setSelectedSection] = useState("all")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    loadStudents()
  }, [])

  useEffect(() => {
    filterStudents()
  }, [students, searchTerm, selectedGrade, selectedSection])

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

  const filterStudents = () => {
    let filtered = [...students]

    if (searchTerm) {
      const search = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (student) =>
          student.firstName.toLowerCase().includes(search) ||
          student.lastName.toLowerCase().includes(search) ||
          student.studentId.toLowerCase().includes(search) ||
          student.email.toLowerCase().includes(search),
      )
    }

    if (selectedGrade !== "all") {
      filtered = filtered.filter((student) => student.academicInfo.grade === selectedGrade)
    }

    if (selectedSection !== "all") {
      filtered = filtered.filter((student) => student.academicInfo.section === selectedSection)
    }

    setFilteredStudents(filtered)
  }

  const handleViewProfile = (student: Student) => {
    setSelectedStudent(student)
    setShowProfile(true)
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
            <p className="text-muted-foreground">Loading student profiles...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-4 p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Student Profiles</h1>
            <p className="text-muted-foreground">Comprehensive student profile management and overview</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Profiles
            </Button>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Student
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Search & Filter</CardTitle>
            <CardDescription>Find and filter student profiles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, ID, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="all">All Grades</option>
                  {uniqueGrades.map((grade) => (
                    <option key={grade} value={grade}>
                      Grade {grade}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
                >
                  <option value="all">All Sections</option>
                  {uniqueSections.map((section) => (
                    <option key={section} value={section}>
                      Section {section}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredStudents.map((student) => (
            <Card key={student.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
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
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Grade:</span>
                    <span className="font-medium">Grade {student.academicInfo.grade}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Section:</span>
                    <span className="font-medium">Section {student.academicInfo.section}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Roll No:</span>
                    <span className="font-medium">{student.academicInfo.rollNumber}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Badge className={getStatusColor(student.academicInfo.status)} variant="outline">
                    {student.academicInfo.status}
                  </Badge>
                  <Button variant="outline" size="sm" onClick={() => handleViewProfile(student)}>
                    <Eye className="mr-1 h-3 w-3" />
                    View
                  </Button>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Contact: {student.parentInfo.guardianPhone}</span>
                    <span>Fee: ₹{(student.feeInfo.pendingAmount / 1000).toFixed(0)}k due</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <UserPlus className="mx-auto h-12 w-12 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No students found</h3>
                <p>No students match your current search and filter criteria.</p>
              </div>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedGrade("all")
                  setSelectedSection("all")
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                Showing {filteredStudents.length} of {students.length} students
              </span>
              <div className="flex items-center space-x-4">
                <span>Active: {students.filter((s) => s.academicInfo.status === "active").length}</span>
                <span>Inactive: {students.filter((s) => s.academicInfo.status === "inactive").length}</span>
                <span>Graduated: {students.filter((s) => s.academicInfo.status === "graduated").length}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student Profile Dialog */}
        <Dialog open={showProfile} onOpenChange={setShowProfile}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedStudent && `${selectedStudent.firstName} ${selectedStudent.lastName}`}</DialogTitle>
              <DialogDescription>Complete student profile and academic information</DialogDescription>
            </DialogHeader>
            {selectedStudent && <StudentProfileView student={selectedStudent} />}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  )
}
