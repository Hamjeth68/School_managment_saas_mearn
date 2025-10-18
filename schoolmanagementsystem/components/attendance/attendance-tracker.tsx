"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Users, Clock, Save, CheckCircle, XCircle, AlertCircle, MinusCircle } from "lucide-react"
import type { Student } from "@/types/student"
import type { AttendanceRecord } from "@/types/attendance"

interface AttendanceTrackerProps {
  students: Student[]
  classId: string
  className: string
  date: Date
  onSave: (records: Omit<AttendanceRecord, "id" | "markedBy" | "markedAt">[]) => void
}

export function AttendanceTracker({ students, classId, className, date, onSave }: AttendanceTrackerProps) {
  const [attendanceRecords, setAttendanceRecords] = useState<
    Record<string, { status: AttendanceRecord["status"]; notes?: string }>
  >({})
  const [isSaving, setIsSaving] = useState(false)

  const handleStatusChange = (studentId: string, status: AttendanceRecord["status"]) => {
    setAttendanceRecords((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], status },
    }))
  }

  const handleNotesChange = (studentId: string, notes: string) => {
    setAttendanceRecords((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], notes },
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const records = students.map((student) => ({
        studentId: student.id,
        classId,
        date,
        status: attendanceRecords[student.id]?.status || "present",
        notes: attendanceRecords[student.id]?.notes,
      }))

      await onSave(records)
    } finally {
      setIsSaving(false)
    }
  }

  const getStatusIcon = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "absent":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "late":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "excused":
        return <MinusCircle className="h-4 w-4 text-blue-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800 border-green-200"
      case "absent":
        return "bg-red-100 text-red-800 border-red-200"
      case "late":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "excused":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const stats = students.reduce(
    (acc, student) => {
      const status = attendanceRecords[student.id]?.status || "present"
      acc[status] = (acc[status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Take Attendance
              </CardTitle>
              <CardDescription>
                {className} - {date.toLocaleDateString()}
              </CardDescription>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{students.length} students</span>
              </div>
              <Button onClick={handleSave} disabled={isSaving} className="bg-primary hover:bg-primary/90">
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save Attendance"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Stats Summary */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-700">{stats.present || 0}</div>
              <div className="text-sm text-green-600">Present</div>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="text-2xl font-bold text-red-700">{stats.absent || 0}</div>
              <div className="text-sm text-red-600">Absent</div>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="text-2xl font-bold text-yellow-700">{stats.late || 0}</div>
              <div className="text-sm text-yellow-600">Late</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-700">{stats.excused || 0}</div>
              <div className="text-sm text-blue-600">Excused</div>
            </div>
          </div>

          {/* Student List */}
          <div className="space-y-4">
            {students.map((student) => {
              const record = attendanceRecords[student.id]
              const status = record?.status || "present"

              return (
                <div key={student.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={student.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {student.firstName.charAt(0)}
                      {student.lastName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="font-medium">
                      {student.firstName} {student.lastName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Roll: {student.academicInfo.rollNumber} | ID: {student.studentId}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(status)}
                      <Badge className={getStatusColor(status)} variant="outline">
                        {status}
                      </Badge>
                    </div>

                    <Select value={status} onValueChange={(value) => handleStatusChange(student.id, value as any)}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="present">Present</SelectItem>
                        <SelectItem value="absent">Absent</SelectItem>
                        <SelectItem value="late">Late</SelectItem>
                        <SelectItem value="excused">Excused</SelectItem>
                      </SelectContent>
                    </Select>

                    {(status === "absent" || status === "late" || status === "excused") && (
                      <div className="w-48">
                        <Textarea
                          placeholder="Add notes..."
                          value={record?.notes || ""}
                          onChange={(e) => handleNotesChange(student.id, e.target.value)}
                          className="min-h-[60px]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
