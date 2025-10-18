"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Users, BookOpen, Calendar, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ClassInfo {
  id: string
  name: string
  grade: string
  section: string
  classTeacher: string
  totalStudents: number
  subjects: string[]
  room: string
  academicYear: string
}

const mockClasses: ClassInfo[] = [
  {
    id: "1",
    name: "Grade 10-A",
    grade: "10",
    section: "A",
    classTeacher: "Dr. Smith",
    totalStudents: 32,
    subjects: ["Mathematics", "Physics", "Chemistry", "English", "History"],
    room: "Room 101",
    academicYear: "2024-2025",
  },
  {
    id: "2",
    name: "Grade 10-B",
    grade: "10",
    section: "B",
    classTeacher: "Ms. Johnson",
    totalStudents: 28,
    subjects: ["Mathematics", "Physics", "Chemistry", "English", "Geography"],
    room: "Room 102",
    academicYear: "2024-2025",
  },
  {
    id: "3",
    name: "Grade 9-A",
    grade: "9",
    section: "A",
    classTeacher: "Mr. Brown",
    totalStudents: 30,
    subjects: ["Mathematics", "Science", "English", "Social Studies", "Art"],
    room: "Room 201",
    academicYear: "2024-2025",
  },
  {
    id: "4",
    name: "Grade 9-B",
    grade: "9",
    section: "B",
    classTeacher: "Ms. Davis",
    totalStudents: 26,
    subjects: ["Mathematics", "Science", "English", "Social Studies", "Music"],
    room: "Room 202",
    academicYear: "2024-2025",
  },
]

export function ClassManagement() {
  const [classes] = useState<ClassInfo[]>(mockClasses)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredClasses = classes.filter(
    (classInfo) =>
      classInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      classInfo.classTeacher.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalStudents = classes.reduce((sum, classInfo) => sum + classInfo.totalStudents, 0)
  const totalClasses = classes.length
  const averageClassSize = Math.round(totalStudents / totalClasses)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold">{totalClasses}</p>
              </div>
              <BookOpen className="h-8 w-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Class Size</p>
                <p className="text-2xl font-bold">{averageClassSize}</p>
              </div>
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Academic Year</p>
                <p className="text-2xl font-bold">2024-25</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Class Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Class Management</CardTitle>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Class
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search classes or teachers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Class Name</TableHead>
                <TableHead>Class Teacher</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Subjects</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClasses.map((classInfo) => (
                <TableRow key={classInfo.id}>
                  <TableCell className="font-medium">{classInfo.name}</TableCell>
                  <TableCell>{classInfo.classTeacher}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{classInfo.totalStudents} students</Badge>
                  </TableCell>
                  <TableCell>{classInfo.room}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {classInfo.subjects.slice(0, 3).map((subject) => (
                        <Badge key={subject} variant="secondary" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                      {classInfo.subjects.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{classInfo.subjects.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Class</DropdownMenuItem>
                        <DropdownMenuItem>View Students</DropdownMenuItem>
                        <DropdownMenuItem>Manage Subjects</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
