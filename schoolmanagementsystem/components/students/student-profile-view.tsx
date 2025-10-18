'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Separator } from '../ui/separator'
import { ScrollArea } from '../ui/scroll-area'
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  GraduationCap,
  Heart,
  Bus,
  Home,
  CreditCard,
  FileText,
  History,
  Edit,
  Download
} from 'lucide-react'
import { Student } from '../../types/student'
import { format } from 'date-fns'

interface StudentProfileViewProps {
  student: Student
  onEdit?: () => void
  onDownload?: () => void
}

export function StudentProfileView({ student, onEdit, onDownload }: StudentProfileViewProps) {
  const [activeTab, setActiveTab] = useState('overview')

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  const formatDate = (date: string | Date) => {
    return format(new Date(date), 'MMM dd, yyyy')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={student.avatar || "/placeholder-user.jpg"} />
                <AvatarFallback className="text-lg">
                  {getInitials(student.firstName + ' ' + student.lastName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">
                  {student.firstName} {student.lastName}
                </h1>
                <p className="text-muted-foreground">Student ID: {student.studentId}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant={student.academicInfo.status === 'active' ? 'default' : 'secondary'}>
                    {student.academicInfo.status}
                  </Badge>
                  <Badge variant="outline">
                    Grade {student.academicInfo.grade}
                  </Badge>
                  <Badge variant="outline">
                    {student.academicInfo.section}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              {onEdit && (
                <Button variant="outline" onClick={onEdit}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              )}
              {onDownload && (
                <Button variant="outline" onClick={onDownload}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="academic">Academic</TabsTrigger>
          <TabsTrigger value="medical">Medical</TabsTrigger>
          <TabsTrigger value="transport">Transport</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                  <p>{student.firstName} {student.lastName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                  <p>{formatDate(student.dateOfBirth)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Gender</label>
                  <p className="capitalize">{student.gender}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Nationality</label>
                  <p>{student.nationality}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Religion</label>
                  <p>{student.religion || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Category</label>
                  <p className="uppercase">{student.category}</p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Phone className="h-5 w-5 mr-2" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    {student.email}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <p className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    {student.phone || 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Address</label>
                  <p className="flex items-start">
                    <MapPin className="h-4 w-4 mr-2 mt-1" />
                    <span>
                      {student.address.street}, {student.address.city}<br />
                      {student.address.state} {student.address.zipCode}<br />
                      {student.address.country}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Parent Information */}
            <Card>
              <CardHeader>
                <CardTitle>Parent/Guardian Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Father</label>
                  <p>{student.parentInfo.fatherName}</p>
                  <p className="text-sm text-muted-foreground">{student.parentInfo.fatherPhone || 'N/A'}</p>
                  <p className="text-sm text-muted-foreground">{student.parentInfo.fatherOccupation || 'N/A'}</p>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Mother</label>
                  <p>{student.parentInfo.motherName}</p>
                  <p className="text-sm text-muted-foreground">{student.parentInfo.motherPhone || 'N/A'}</p>
                  <p className="text-sm text-muted-foreground">{student.parentInfo.motherOccupation || 'N/A'}</p>
                </div>
                {student.parentInfo.guardianName && (
                  <>
                    <Separator />
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Guardian</label>
                      <p>{student.parentInfo.guardianName}</p>
                      <p className="text-sm text-muted-foreground">{student.parentInfo.guardianPhone}</p>
                      <p className="text-sm text-muted-foreground">{student.parentInfo.guardianRelation || 'N/A'}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {student.tags?.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  )) || <p className="text-muted-foreground">No tags assigned</p>}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="academic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="h-5 w-5 mr-2" />
                Academic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Current Grade</label>
                  <p>{student.academicInfo.grade}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Section</label>
                  <p>{student.academicInfo.section}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Roll Number</label>
                  <p>{student.academicInfo.rollNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Academic Year</label>
                  <p>{student.academicInfo.academicYear}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Admission Date</label>
                  <p>{formatDate(student.academicInfo.admissionDate)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Admission Number</label>
                  <p>{student.academicInfo.admissionNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Previous School</label>
                  <p>{student.academicInfo.previousSchool || 'N/A'}</p>
                </div>
              </div>
              {student.academicInfo.subjects && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Subjects</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {student.academicInfo.subjects.map((subject, index) => (
                      <Badge key={index} variant="outline">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medical" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 mr-2" />
                Medical Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {student.medicalInfo ? (
                <>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Allergies</label>
                    <p>{student.medicalInfo.allergies?.join(', ') || 'None'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Medical Conditions</label>
                    <p>{student.medicalInfo.medicalConditions?.join(', ') || 'None'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Medications</label>
                    <p>{student.medicalInfo.medications?.join(', ') || 'None'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Emergency Contact</label>
                    <p>{student.medicalInfo.emergencyContact?.name}</p>
                    <p className="text-sm text-muted-foreground">{student.medicalInfo.emergencyContact?.phone}</p>
                    <p className="text-sm text-muted-foreground">{student.medicalInfo.emergencyContact?.relationship}</p>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground">No medical information available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transport" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bus className="h-5 w-5 mr-2" />
                Transport Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {student.transportInfo ? (
                <>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Transport Mode</label>
                    <p className="capitalize">{student.transportInfo.mode}</p>
                  </div>
                  {student.transportInfo.busRoute && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Bus Route</label>
                      <p>{student.transportInfo.busRoute}</p>
                    </div>
                  )}
                  {student.transportInfo.pickupPoint && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Pickup Point</label>
                      <p>{student.transportInfo.pickupPoint}</p>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-muted-foreground">No transport information available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Fee Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {student.feeInfo ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Total Fee</label>
                      <p className="text-lg font-semibold">${student.feeInfo.totalFee}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Paid Amount</label>
                      <p className="text-lg font-semibold text-green-600">${student.feeInfo.paidAmount}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Pending Amount</label>
                      <p className="text-lg font-semibold text-red-600">${student.feeInfo.pendingAmount}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                      <Badge variant={student.feeInfo.status === 'paid' ? 'default' : 'destructive'}>
                        {student.feeInfo.status}
                      </Badge>
                    </div>
                  </div>
                  {student.feeInfo.dueDate && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Due Date</label>
                      <p>{formatDate(student.feeInfo.dueDate)}</p>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-muted-foreground">No fee information available</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              {student.documents && student.documents.length > 0 ? (
                <div className="space-y-3">
                  {student.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">{doc.type}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No documents uploaded</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
