"use client"
import { useState, useRef } from "react"
import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { ArrowLeft, Upload, X, Save } from "lucide-react"
import { FeeManagementSection } from "./fee-management-section"
import { FeeManagementService } from "@/lib/services/fee-management"
import type { Student, StudentFormData, FeeStructure, Scholarship, PaymentRecord } from "@/types/student"

interface StudentFormProps {
  student?: Student
  onSubmit: (data: StudentFormData) => void
  onCancel?: () => void
  isLoading?: boolean
  className?: string
}

export function StudentForm({ student, onSubmit, onCancel, isLoading }: StudentFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [photoPreview, setPhotoPreview] = useState<string | null>(student?.avatar || null)
  const [feeData, setFeeData] = useState<{
    totalFee: number
    feeStructure: FeeStructure[]
    scholarships: Scholarship[]
    initialPayment?: PaymentRecord
  }>({
    totalFee: student?.feeInfo?.totalFee || 0,
    feeStructure: student?.feeInfo?.feeStructure || [],
    scholarships: student?.feeInfo?.scholarships || [],
    initialPayment: undefined
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    // Personal Information Validation
    if (!formData.firstName?.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName?.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email?.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
    if (!formData.nationality?.trim()) newErrors.nationality = 'Nationality is required'

    // Address Validation
    if (!formData.street?.trim()) newErrors.street = 'Street address is required'
    if (!formData.city?.trim()) newErrors.city = 'City is required'
    if (!formData.state?.trim()) newErrors.state = 'State is required'
    if (!formData.zipCode?.trim()) newErrors.zipCode = 'ZIP code is required'
    if (!formData.country?.trim()) newErrors.country = 'Country is required'

    // Academic Information Validation
    if (!formData.grade?.trim()) newErrors.grade = 'Grade is required'
    if (!formData.rollNumber?.trim()) newErrors.rollNumber = 'Roll number is required'
    if (!formData.admissionDate) newErrors.admissionDate = 'Admission date is required'
    if (!formData.admissionNumber?.trim()) newErrors.admissionNumber = 'Admission number is required'
    if (!formData.academicYear?.trim()) newErrors.academicYear = 'Academic year is required'

    // Parent Information Validation
    if (!formData.fatherName?.trim()) newErrors.fatherName = 'Father\'s name is required'
    if (!formData.motherName?.trim()) newErrors.motherName = 'Mother\'s name is required'
    if (!formData.guardianPhone?.trim()) newErrors.guardianPhone = 'Guardian phone is required'
    if (!formData.guardianEmail?.trim()) newErrors.guardianEmail = 'Guardian email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.guardianEmail)) newErrors.guardianEmail = 'Invalid guardian email format'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const [formData, setFormData] = useState<StudentFormData>({
    studentId: student?.studentId || "",
    firstName: student?.firstName || "",
    lastName: student?.lastName || "",
    email: student?.email || "",
    phone: student?.phone || "",
    dateOfBirth: student?.dateOfBirth ? student.dateOfBirth.toISOString().split("T")[0] : "",
    gender: student?.gender || "male",
    nationality: student?.nationality || "Indian",
    religion: student?.religion || "",
    caste: student?.caste || "",
    category: student?.category || "general",
    street: student?.address?.street || "",
    city: student?.address?.city || "",
    state: student?.address?.state || "",
    zipCode: student?.address?.zipCode || "",
    country: student?.address?.country || "India",
    fatherName: student?.parentInfo?.fatherName || "",
    fatherOccupation: student?.parentInfo?.fatherOccupation || "",
    fatherPhone: student?.parentInfo?.fatherPhone || "",
    fatherEmail: student?.parentInfo?.fatherEmail || "",
    motherName: student?.parentInfo?.motherName || "",
    motherOccupation: student?.parentInfo?.motherOccupation || "",
    motherPhone: student?.parentInfo?.motherPhone || "",
    motherEmail: student?.parentInfo?.motherEmail || "",
    guardianName: student?.parentInfo?.guardianName || "",
    guardianRelation: student?.parentInfo?.guardianRelation || "",
    guardianPhone: student?.parentInfo?.guardianPhone || "",
    guardianEmail: student?.parentInfo?.guardianEmail || "",
    annualIncome: student?.parentInfo?.annualIncome || 0,
    grade: student?.academicInfo?.grade || "",
    section: student?.academicInfo?.section || "",
    rollNumber: student?.academicInfo?.rollNumber || "",
    admissionDate: student?.academicInfo?.admissionDate
      ? student.academicInfo.admissionDate.toISOString().split("T")[0]
      : "",
    admissionNumber: student?.academicInfo?.admissionNumber || "",
    previousSchool: student?.academicInfo?.previousSchool || "",
    academicYear: student?.academicInfo?.academicYear || "2024-25",
    stream: student?.academicInfo?.stream || "",
    subjects: student?.academicInfo?.subjects || [],
    bloodGroup: student?.medicalInfo?.bloodGroup || "",
    allergies: student?.medicalInfo?.allergies || [],
    medications: student?.medicalInfo?.medications || [],
    medicalConditions: student?.medicalInfo?.medicalConditions || [],
    emergencyContact: student?.medicalInfo?.emergencyContact || "",
    doctorName: student?.medicalInfo?.doctorName || "",
    doctorPhone: student?.medicalInfo?.doctorPhone || "",
    insuranceDetails: student?.medicalInfo?.insuranceDetails || "",
    busRoute: student?.transportInfo?.busRoute || "",
    pickupPoint: student?.transportInfo?.pickupPoint || "",
    dropPoint: student?.transportInfo?.dropPoint || "",
    transportFee: student?.transportInfo?.transportFee || 0,
    isHostelite: student?.hostelInfo?.isHostelite || false,
    roomNumber: student?.hostelInfo?.roomNumber || "",
    hostelBlock: student?.hostelInfo?.hostelBlock || "",
    hostelFee: student?.hostelInfo?.hostelFee || 0,
    totalFee: student?.feeInfo?.totalFee || 0,
    customFields: student?.customFields || {},
    tags: student?.tags || [],
    avatar: student?.avatar || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Clear previous errors
    setErrors({})
    
    // Validate form
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Generate fees automatically for new students
      if (!student) {
        try {
          // Create student object from form data
        const newStudent = {
          id: formData.studentId || `STU${Date.now()}`,
          studentId: formData.studentId || `STU${Date.now()}`,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          dateOfBirth: new Date(formData.dateOfBirth),
          gender: formData.gender,
          nationality: formData.nationality,
          religion: formData.religion,
          caste: formData.caste,
          category: formData.category,
          address: {
            street: formData.street,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country
          },
          parentInfo: {
            fatherName: formData.fatherName,
            fatherOccupation: formData.fatherOccupation,
            fatherPhone: formData.fatherPhone,
            fatherEmail: formData.fatherEmail,
            motherName: formData.motherName,
            motherOccupation: formData.motherOccupation,
            motherPhone: formData.motherPhone,
            motherEmail: formData.motherEmail,
            guardianName: formData.guardianName,
            guardianRelation: formData.guardianRelation,
            guardianPhone: formData.guardianPhone,
            guardianEmail: formData.guardianEmail,
            annualIncome: formData.annualIncome
          },
          academicInfo: {
            grade: formData.grade,
            section: formData.section,
            rollNumber: formData.rollNumber,
            admissionDate: new Date(formData.admissionDate),
            admissionNumber: formData.admissionNumber,
            previousSchool: formData.previousSchool,
            status: "active" as const,
            academicYear: formData.academicYear,
            stream: formData.stream,
            subjects: formData.subjects
          },
          medicalInfo: {
            bloodGroup: formData.bloodGroup,
            allergies: formData.allergies,
            medications: formData.medications,
            medicalConditions: formData.medicalConditions,
            emergencyContact: formData.emergencyContact,
            doctorName: formData.doctorName,
            doctorPhone: formData.doctorPhone,
            insuranceDetails: formData.insuranceDetails
          },
          transportInfo: {
            busRoute: formData.busRoute,
            pickupPoint: formData.pickupPoint,
            dropPoint: formData.dropPoint,
            transportFee: formData.transportFee
          },
          hostelInfo: {
            isHostelite: formData.isHostelite,
            roomNumber: formData.roomNumber,
            hostelFee: formData.hostelFee
          },
          customFields: formData.customFields,
          tags: formData.tags,
          avatar: formData.avatar,
          tenantId: "default",
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: "admin",
          lastModifiedBy: "admin"
        }
        
        // Generate fees automatically for new students
        if (feeData.feeStructure.length > 0) {
          try {
            // Update student ID in fee structure and scholarships
            const updatedFeeStructure = feeData.feeStructure.map(fee => ({
              ...fee,
              studentId: newStudent.id
            }))
            
            const updatedScholarships = feeData.scholarships.map(scholarship => ({
              ...scholarship,
              studentId: newStudent.id
            }))

            // Create fee account with comprehensive data
            const feeAccount = await FeeManagementService.createStudentFeeAccount({
              studentId: newStudent.id,
              academicYear: formData.academicYear,
              totalFee: feeData.totalFee,
              feeStructure: updatedFeeStructure,
              scholarships: updatedScholarships,
              initialPayment: feeData.initialPayment
            })
            
            console.log('Created comprehensive fee account for student:', newStudent.id)
          } catch (error) {
            console.error('Error generating fees:', error)
            // Continue with form submission even if fee generation fails
          }
        }

        // Include fee data in form submission
        const enhancedFormData = {
          ...formData,
          totalFee: feeData.totalFee,
          feeStructure: feeData.feeStructure,
          scholarships: feeData.scholarships,
          initialPayment: feeData.initialPayment
        }

        onSubmit(enhancedFormData)
        } catch (error) {
          console.error('Error creating student:', error)
        }
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setErrors({ submit: 'Failed to submit form. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof StudentFormData, value: any) => {
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
    
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file')
        return
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setPhotoPreview(result)
        handleInputChange('avatar', result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removePhoto = () => {
    setPhotoPreview(null)
    handleInputChange('avatar', '')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-foreground">
              {student ? "Edit Student" : "Add New Student"}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              {student ? "Update student information" : "Enter student details to create a new record"}
            </p>
          </div>
          <Button variant="outline" asChild className="shadow-sm shrink-0">
            <Link href="/students">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Students
            </Link>
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <Tabs defaultValue="personal" className="w-full">
            <div className="w-full overflow-x-auto">
              <TabsList className="grid w-full min-w-[800px] grid-cols-8 h-12 bg-muted/50 rounded-lg p-1 text-xs sm:text-sm">
                <TabsTrigger value="personal" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Personal
                </TabsTrigger>
                <TabsTrigger value="academic" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Academic
                </TabsTrigger>
                <TabsTrigger value="parent" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Parent
                </TabsTrigger>
                <TabsTrigger value="fees" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Fees
                </TabsTrigger>
                <TabsTrigger value="medical" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Medical
                </TabsTrigger>
                <TabsTrigger value="transport" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Transport
                </TabsTrigger>
                <TabsTrigger value="hostel" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Hostel
                </TabsTrigger>
                <TabsTrigger value="documents" className="data-[state=active]:bg-background data-[state=active]:shadow-sm px-2">
                  Documents
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="personal" className="mt-6">
              <Card className="shadow-sm border bg-card w-full">
                <CardHeader className="pb-4 px-4 md:px-6">
                  <CardTitle className="text-lg md:text-xl font-semibold">Personal Information</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">Basic personal details of the student</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 p-4 md:p-6">
                {/* Student Photo Upload Section */}
                <div className="flex flex-col items-center space-y-4 pb-6 border-b">
                  <div className="relative">
                    {photoPreview ? (
                      <div className="relative">
                        <img
                          src={photoPreview}
                          alt="Student Photo"
                          className="w-32 h-32 rounded-full object-cover border-4 border-muted shadow-lg"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute -top-2 -right-2 rounded-full w-8 h-8 p-0"
                          onClick={removePhoto}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="w-32 h-32 rounded-full border-2 border-dashed border-muted-foreground/25 flex items-center justify-center bg-muted/50">
                        <Upload className="h-8 w-8 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="text-center space-y-2">
                    <Label htmlFor="photo-upload" className="text-sm font-medium">Student Photo</Label>
                    <div className="flex flex-col items-center space-y-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-9"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        {photoPreview ? 'Change Photo' : 'Upload Photo'}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        JPG, PNG up to 5MB
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      required
                      className={`h-10 ${errors.firstName ? 'border-red-500' : ''}`}
                      placeholder="Enter first name"
                    />
                    {errors.firstName && (
                      <p className="text-sm text-red-500">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm font-medium">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      required
                      className="h-10"
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                      className="h-10"
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">Phone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="h-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth" className="text-sm font-medium">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      required
                      className="h-10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-sm font-medium">Gender *</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                      <SelectTrigger className="h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nationality" className="text-sm font-medium">Nationality *</Label>
                    <Input
                      id="nationality"
                      value={formData.nationality}
                      onChange={(e) => handleInputChange("nationality", e.target.value)}
                      required
                      className="h-10"
                      placeholder="Enter nationality"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="religion" className="text-sm font-medium">Religion</Label>
                    <Input
                      id="religion"
                      value={formData.religion}
                      onChange={(e) => handleInputChange("religion", e.target.value)}
                      className="h-10"
                      placeholder="Enter religion"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-medium">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="obc">OBC</SelectItem>
                        <SelectItem value="sc">SC</SelectItem>
                        <SelectItem value="st">ST</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="caste" className="text-sm font-medium">Caste</Label>
                    <Input
                      id="caste"
                      value={formData.caste}
                      onChange={(e) => handleInputChange("caste", e.target.value)}
                      className="h-10"
                      placeholder="Enter caste"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="studentId" className="text-sm font-medium">Student ID</Label>
                    <Input
                      id="studentId"
                      value={formData.studentId || ""}
                      onChange={(e) => handleInputChange("studentId", e.target.value)}
                      className="h-10"
                      placeholder="Auto-generated if empty"
                      disabled
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="border-t pt-6">
                    <h4 className="font-semibold text-lg mb-4">Address Information</h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="street" className="text-sm font-medium">Street Address *</Label>
                        <Input
                          id="street"
                          value={formData.street}
                          onChange={(e) => handleInputChange("street", e.target.value)}
                          required
                          className="h-10"
                          placeholder="Enter street address"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city" className="text-sm font-medium">City *</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => handleInputChange("city", e.target.value)}
                            required
                            className="h-10"
                            placeholder="Enter city"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state" className="text-sm font-medium">State *</Label>
                          <Input
                            id="state"
                            value={formData.state}
                            onChange={(e) => handleInputChange("state", e.target.value)}
                            required
                            className="h-10"
                            placeholder="Enter state"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="zipCode" className="text-sm font-medium">ZIP Code *</Label>
                          <Input
                            id="zipCode"
                            value={formData.zipCode}
                            onChange={(e) => handleInputChange("zipCode", e.target.value)}
                            required
                            className="h-10"
                            placeholder="Enter ZIP code"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="country" className="text-sm font-medium">Country *</Label>
                          <Input
                            id="country"
                            value={formData.country}
                            onChange={(e) => handleInputChange("country", e.target.value)}
                            required
                            className="h-10"
                            placeholder="Enter country"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="academic" className="mt-6">
            <Card className="shadow-sm border-0 bg-card">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Academic Information</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">Student's academic details and enrollment information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="grade" className="text-sm font-medium">Grade *</Label>
                    <Select value={formData.grade} onValueChange={(value) => handleInputChange("grade", value)}>
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select grade" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((grade) => (
                          <SelectItem key={grade} value={grade.toString()}>
                            Grade {grade}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="section">Section *</Label>
                    <Select value={formData.section} onValueChange={(value) => handleInputChange("section", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                      <SelectContent>
                        {["A", "B", "C", "D", "E"].map((section) => (
                          <SelectItem key={section} value={section}>
                            Section {section}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rollNumber">Roll Number *</Label>
                    <Input
                      id="rollNumber"
                      value={formData.rollNumber}
                      onChange={(e) => handleInputChange("rollNumber", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="admissionDate">Admission Date *</Label>
                    <Input
                      id="admissionDate"
                      type="date"
                      value={formData.admissionDate}
                      onChange={(e) => handleInputChange("admissionDate", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admissionNumber">Admission Number *</Label>
                    <Input
                      id="admissionNumber"
                      value={formData.admissionNumber}
                      onChange={(e) => handleInputChange("admissionNumber", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="academicYear">Academic Year *</Label>
                    <Input
                      id="academicYear"
                      value={formData.academicYear}
                      onChange={(e) => handleInputChange("academicYear", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="previousSchool">Previous School</Label>
                    <Input
                      id="previousSchool"
                      value={formData.previousSchool}
                      onChange={(e) => handleInputChange("previousSchool", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="parent">
            <Card>
              <CardHeader>
                <CardTitle>Parent/Guardian Information</CardTitle>
                <CardDescription>Contact details of student's parents or guardians</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fatherName">Father's Name *</Label>
                    <Input
                      id="fatherName"
                      value={formData.fatherName}
                      onChange={(e) => handleInputChange("fatherName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                    <Input
                      id="fatherOccupation"
                      value={formData.fatherOccupation}
                      onChange={(e) => handleInputChange("fatherOccupation", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fatherPhone">Father's Phone</Label>
                    <Input
                      id="fatherPhone"
                      value={formData.fatherPhone}
                      onChange={(e) => handleInputChange("fatherPhone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fatherEmail">Father's Email</Label>
                    <Input
                      id="fatherEmail"
                      type="email"
                      value={formData.fatherEmail}
                      onChange={(e) => handleInputChange("fatherEmail", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="motherName">Mother's Name *</Label>
                    <Input
                      id="motherName"
                      value={formData.motherName}
                      onChange={(e) => handleInputChange("motherName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherOccupation">Mother's Occupation</Label>
                    <Input
                      id="motherOccupation"
                      value={formData.motherOccupation}
                      onChange={(e) => handleInputChange("motherOccupation", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="motherPhone">Mother's Phone</Label>
                    <Input
                      id="motherPhone"
                      value={formData.motherPhone}
                      onChange={(e) => handleInputChange("motherPhone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherEmail">Mother's Email</Label>
                    <Input
                      id="motherEmail"
                      type="email"
                      value={formData.motherEmail}
                      onChange={(e) => handleInputChange("motherEmail", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guardianName">Guardian Name</Label>
                    <Input
                      id="guardianName"
                      value={formData.guardianName}
                      onChange={(e) => handleInputChange("guardianName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guardianRelation">Guardian Relation</Label>
                    <Input
                      id="guardianRelation"
                      value={formData.guardianRelation}
                      onChange={(e) => handleInputChange("guardianRelation", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="annualIncome">Annual Income</Label>
                    <Input
                      id="annualIncome"
                      type="number"
                      value={formData.annualIncome}
                      onChange={(e) => handleInputChange("annualIncome", parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                    <Input
                      id="guardianPhone"
                      value={formData.guardianPhone}
                      onChange={(e) => handleInputChange("guardianPhone", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guardianEmail">Guardian Email *</Label>
                    <Input
                      id="guardianEmail"
                      type="email"
                      value={formData.guardianEmail}
                      onChange={(e) => handleInputChange("guardianEmail", e.target.value)}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fees">
            <FeeManagementSection
              grade={formData.grade}
              academicYear={formData.academicYear}
              onFeeDataChange={setFeeData}
              initialData={{
                totalFee: feeData.totalFee,
                feeStructure: feeData.feeStructure,
                scholarships: feeData.scholarships
              }}
            />
          </TabsContent>

          <TabsContent value="medical">
            <Card>
              <CardHeader>
                <CardTitle>Medical Information</CardTitle>
                <CardDescription>Health-related information and emergency contacts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <Select
                      value={formData.bloodGroup}
                      onValueChange={(value) => handleInputChange("bloodGroup", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
                          <SelectItem key={group} value={group}>
                            {group}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">Emergency Contact</Label>
                    <Input
                      id="emergencyContact"
                      value={formData.emergencyContact}
                      onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="doctorName">Doctor Name</Label>
                    <Input
                      id="doctorName"
                      value={formData.doctorName}
                      onChange={(e) => handleInputChange("doctorName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="doctorPhone">Doctor Phone</Label>
                    <Input
                      id="doctorPhone"
                      value={formData.doctorPhone}
                      onChange={(e) => handleInputChange("doctorPhone", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies</Label>
                  <Textarea
                    id="allergies"
                    value={Array.isArray(formData.allergies) ? formData.allergies.join(', ') : formData.allergies}
                    onChange={(e) => handleInputChange("allergies", e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                    placeholder="List any known allergies (comma separated)..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medications">Current Medications</Label>
                  <Textarea
                    id="medications"
                    value={Array.isArray(formData.medications) ? formData.medications.join(', ') : formData.medications}
                    onChange={(e) => handleInputChange("medications", e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                    placeholder="List current medications (comma separated)..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="insuranceDetails">Insurance Details</Label>
                  <Textarea
                    id="insuranceDetails"
                    value={formData.insuranceDetails}
                    onChange={(e) => handleInputChange("insuranceDetails", e.target.value)}
                    placeholder="Insurance policy details..."
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transport" className="mt-6">
            <Card className="shadow-sm border-0 bg-card">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Transport Information</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">Student's transportation details and bus route information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="busRoute" className="text-sm font-medium">Bus Route</Label>
                    <Input
                      id="busRoute"
                      value={formData.busRoute}
                      onChange={(e) => handleInputChange("busRoute", e.target.value)}
                      className="h-10"
                      placeholder="Enter bus route number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transportFee" className="text-sm font-medium">Transport Fee</Label>
                    <Input
                      id="transportFee"
                      type="number"
                      value={formData.transportFee}
                      onChange={(e) => handleInputChange("transportFee", parseInt(e.target.value) || 0)}
                      className="h-10"
                      placeholder="Enter transport fee"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="pickupPoint" className="text-sm font-medium">Pickup Point</Label>
                    <Input
                      id="pickupPoint"
                      value={formData.pickupPoint}
                      onChange={(e) => handleInputChange("pickupPoint", e.target.value)}
                      className="h-10"
                      placeholder="Enter pickup location"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dropPoint" className="text-sm font-medium">Drop Point</Label>
                    <Input
                      id="dropPoint"
                      value={formData.dropPoint}
                      onChange={(e) => handleInputChange("dropPoint", e.target.value)}
                      className="h-10"
                      placeholder="Enter drop location"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hostel" className="mt-6">
            <Card className="shadow-sm border-0 bg-card">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Hostel Information</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">Student's hostel accommodation details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="isHostelite" className="text-sm font-medium">Hostel Resident</Label>
                    <Select value={formData.isHostelite ? "true" : "false"} onValueChange={(value) => handleInputChange("isHostelite", value === "true")}>
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Yes</SelectItem>
                        <SelectItem value="false">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roomNumber" className="text-sm font-medium">Room Number</Label>
                    <Input
                      id="roomNumber"
                      value={formData.roomNumber}
                      onChange={(e) => handleInputChange("roomNumber", e.target.value)}
                      className="h-10"
                      placeholder="Enter room number"
                      disabled={!formData.isHostelite}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hostelBlock" className="text-sm font-medium">Hostel Block</Label>
                    <Input
                      id="hostelBlock"
                      value={formData.hostelBlock}
                      onChange={(e) => handleInputChange("hostelBlock", e.target.value)}
                      className="h-10"
                      placeholder="Enter hostel block"
                      disabled={!formData.isHostelite}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="hostelFee" className="text-sm font-medium">Hostel Fee</Label>
                    <Input
                      id="hostelFee"
                      type="number"
                      value={formData.hostelFee}
                      onChange={(e) => handleInputChange("hostelFee", parseInt(e.target.value) || 0)}
                      className="h-10"
                      placeholder="Enter hostel fee"
                      disabled={!formData.isHostelite}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="totalFee" className="text-sm font-medium">Total Fee</Label>
                    <Input
                      id="totalFee"
                      type="number"
                      value={formData.totalFee}
                      onChange={(e) => handleInputChange("totalFee", parseInt(e.target.value) || 0)}
                      className="h-10"
                      placeholder="Enter total fee"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="mt-6">
            <Card className="shadow-sm border-0 bg-card">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Documents & Additional Information</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">Upload required documents and add custom fields</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Required Documents</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border-2 border-dashed border-muted-foreground/25 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-2">Birth Certificate</p>
                      <Button variant="outline" size="sm">Upload File</Button>
                    </div>
                    <div className="p-4 border-2 border-dashed border-muted-foreground/25 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-2">Transfer Certificate</p>
                      <Button variant="outline" size="sm">Upload File</Button>
                    </div>
                    <div className="p-4 border-2 border-dashed border-muted-foreground/25 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-2">Previous Marksheet</p>
                      <Button variant="outline" size="sm">Upload File</Button>
                    </div>
                    <div className="p-4 border-2 border-dashed border-muted-foreground/25 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground mb-2">Student Photo</p>
                      <Button variant="outline" size="sm">Upload File</Button>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold text-lg mb-4">Tags & Categories</h4>
                  <div className="space-y-2">
                    <Label htmlFor="tags" className="text-sm font-medium">Student Tags</Label>
                    <Textarea
                      id="tags"
                      value={Array.isArray(formData.tags) ? formData.tags.join(', ') : ''}
                      onChange={(e) => handleInputChange("tags", e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                      placeholder="Enter tags separated by commas (e.g., honor_student, sports, arts)"
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end space-x-4 pt-8 border-t bg-muted/20 -mx-6 px-6 py-4 mt-8">
          <Button type="button" variant="outline" onClick={onCancel} className="h-10 px-6">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 h-10 px-6">
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {student ? "Update Student" : "Add Student"}
              </>
            )}
          </Button>
        </div>
        </form>
      </div>
    </div>
  )
}
