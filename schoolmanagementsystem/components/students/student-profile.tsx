"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  User,
  Calendar,
  DollarSign,
  FileText,
  BookOpen,
  MessageSquare,
  Heart,
  Phone,
  Mail,
  MapPin,
  QrCode,
  Download,
} from "lucide-react"
import type { Student } from "@/types/student"

interface StudentProfileProps {
  student: Student
  onEdit?: () => void
  onDelete?: () => void
  isLoading?: boolean
  className?: string
}

export function StudentProfile({ student }: StudentProfileProps) {
  const [activeTab, setActiveTab] = useState("overview")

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

  const generateIDCard = () => {
    console.log("Generating ID card for student:", student.id)
    // In a real app, this would generate a printable ID card with QR code
  }

  return (
    <div className="space-y-6">
      {/* Student Header Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={student.avatar || "/placeholder.svg"} />
              <AvatarFallback className="text-2xl">
                {student.firstName.charAt(0)}
                {student.lastName.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground">Contact Information</h3>
                  <div className="space-y-1 mt-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      {student.email}
                    </div>
                    {student.phone && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        {student.phone}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      {student.address.city}, {student.address.state}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground">Academic Details</h3>
                  <div className="space-y-1 mt-2">
                    <div className="text-sm">
                      Grade {student.academicInfo.grade} - Section {student.academicInfo.section}
                    </div>
                    <div className="text-sm">Roll Number: {student.academicInfo.rollNumber}</div>
                    <Badge className={getStatusColor(student.academicInfo.status)} variant="outline">
                      {student.academicInfo.status}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground">Guardian Contact</h3>
                  <div className="space-y-1 mt-2">
                    <div className="text-sm">{student.parentInfo.fatherName}</div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      {student.parentInfo.guardianPhone}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={generateIDCard} variant="outline" size="sm">
                  <QrCode className="mr-2 h-4 w-4" />
                  Generate ID Card
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export Profile
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="attendance" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Attendance
          </TabsTrigger>
          <TabsTrigger value="fees" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Fees
          </TabsTrigger>
          <TabsTrigger value="exams" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Exams
          </TabsTrigger>
          <TabsTrigger value="assignments" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Assignments
          </TabsTrigger>
          <TabsTrigger value="messages" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Messages
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                    <p className="text-sm">{student.dateOfBirth.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Gender</label>
                    <p className="text-sm capitalize">{student.gender}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Address</label>
                  <p className="text-sm">
                    {student.address.street}, {student.address.city}, {student.address.state} {student.address.zipCode}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Parent/Guardian Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Father's Name</label>
                    <p className="text-sm">{student.parentInfo.fatherName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Mother's Name</label>
                    <p className="text-sm">{student.parentInfo.motherName}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Guardian Phone</label>
                    <p className="text-sm">{student.parentInfo.guardianPhone}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Guardian Email</label>
                    <p className="text-sm">{student.parentInfo.guardianEmail}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {student.medicalInfo && (
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Medical Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {student.medicalInfo.bloodGroup && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Blood Group</label>
                        <p className="text-sm">{student.medicalInfo.bloodGroup}</p>
                      </div>
                    )}
                    {student.medicalInfo.emergencyContact && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Emergency Contact</label>
                        <p className="text-sm">{student.medicalInfo.emergencyContact}</p>
                      </div>
                    )}
                  </div>
                  {student.medicalInfo.allergies && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Allergies</label>
                      <p className="text-sm">{student.medicalInfo.allergies}</p>
                    </div>
                  )}
                  {student.medicalInfo.medications && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Current Medications</label>
                      <p className="text-sm">{student.medicalInfo.medications}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Records</CardTitle>
              <CardDescription>Student attendance history and statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Attendance tracking will be implemented here</p>
                <p className="text-sm">Integration with attendance management system</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees">
          <Card>
            <CardHeader>
              <CardTitle>Fee Records</CardTitle>
              <CardDescription>Payment history and outstanding fees</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Fee management will be implemented here</p>
                <p className="text-sm">Integration with fee management system</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exams">
          <Card>
            <CardHeader>
              <CardTitle>Exam Results</CardTitle>
              <CardDescription>Academic performance and exam history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Exam results will be implemented here</p>
                <p className="text-sm">Integration with exam management system</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments">
          <Card>
            <CardHeader>
              <CardTitle>Assignments</CardTitle>
              <CardDescription>Submitted assignments and grades</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Assignment tracking will be implemented here</p>
                <p className="text-sm">Integration with assignment management system</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages">
          <Card>
            <CardHeader>
              <CardTitle>Messages</CardTitle>
              <CardDescription>Communication history with teachers and school</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Messaging system will be implemented here</p>
                <p className="text-sm">Integration with messaging platform</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
