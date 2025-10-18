"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Plus, MoreHorizontal, Eye, Edit, Trash2, Calendar, Clock, FileText } from "lucide-react"
import Link from "next/link"
import type { Exam } from "@/types/academic"

interface ExamListProps {
  exams: Exam[]
  onEdit?: (exam: Exam) => void
  onDelete?: (examId: string) => void
  onView?: (exam: Exam) => void
  userRole: string
}

export function ExamList({ exams, onEdit, onDelete, onView, userRole }: ExamListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("")

  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.className.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "" || exam.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "ongoing":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getExamTypeColor = (type: string) => {
    switch (type) {
      case "quiz":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "midterm":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "final":
        return "bg-red-100 text-red-800 border-red-200"
      case "unit-test":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-serif flex items-center">
              <FileText className="mr-2 h-6 w-6" />
              Exams
            </CardTitle>
            <CardDescription>Manage exams and track results</CardDescription>
          </div>
          {(userRole === "admin" || userRole === "teacher") && (
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/exams/new">
                <Plus className="mr-2 h-4 w-4" />
                Schedule Exam
              </Link>
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {/* Search and Filter */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search exams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Exams Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exam</TableHead>
                <TableHead>Class & Subject</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExams.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No exams found matching your criteria
                  </TableCell>
                </TableRow>
              ) : (
                filteredExams.map((exam) => (
                  <TableRow key={exam.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{exam.title}</div>
                        <div className="text-sm text-muted-foreground">{exam.maxMarks} marks</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{exam.className}</div>
                      <div className="text-sm text-muted-foreground">{exam.subjectName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{exam.examDate.toLocaleDateString()}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {exam.examDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{exam.duration} min</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getExamTypeColor(exam.examType)} variant="outline">
                        {exam.examType}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(exam.status)} variant="outline">
                        {exam.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onView?.(exam)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {(userRole === "admin" || userRole === "teacher") && (
                            <>
                              <DropdownMenuItem onClick={() => onEdit?.(exam)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => onDelete?.(exam.id)}
                                className="text-destructive focus:text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-muted-foreground">
          Showing {filteredExams.length} of {exams.length} exams
        </div>
      </CardContent>
    </Card>
  )
}
