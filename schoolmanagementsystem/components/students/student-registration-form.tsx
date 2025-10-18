"use client"

import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Plus, X, Upload } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { useCreateStudentMutation } from "@/lib/api/student-api"
import { toast } from "sonner"
import type { StudentFormData } from "@/types/student"

const studentSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"]),
  nationality: z.string().min(1, "Nationality is required"),
  religion: z.string().optional(),
  category: z.enum(["general", "obc", "sc", "st", "other"]),
  street: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
  country: z.string().min(1, "Country is required"),
  fatherName: z.string().min(1, "Father's name is required"),
  motherName: z.string().min(1, "Mother's name is required"),
  guardianPhone: z.string().min(1, "Guardian phone is required"),
  guardianEmail: z.string().email("Invalid guardian email"),
  grade: z.string().min(1, "Grade is required"),
  section: z.string().min(1, "Section is required"),
  rollNumber: z.string().min(1, "Roll number is required"),
  admissionDate: z.string().min(1, "Admission date is required"),
  admissionNumber: z.string().min(1, "Admission number is required"),
  academicYear: z.string().min(1, "Academic year is required"),
  totalFee: z.number().min(0, "Total fee must be positive"),
  isHostelite: z.boolean(),
})

interface StudentRegistrationFormProps {
  onSuccess?: (student: any) => void
  onCancel?: () => void
}

export function StudentRegistrationForm({ onSuccess, onCancel }: StudentRegistrationFormProps) {
  const [createStudent, { isLoading }] = useCreateStudentMutation()
  const [currentTab, setCurrentTab] = useState("personal")
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")

  const form = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      gender: "male",
      category: "general",
      country: "India",
      isHostelite: false,
      totalFee: 0,
    },
  })

  const onSubmit = async (data: StudentFormData) => {
    try {
      const result = await createStudent({
        ...data,
        tags,
      }).unwrap()

      toast.success("Student registered successfully!", {
        description: `Login credentials have been sent to ${data.guardianEmail}`,
      })

      onSuccess?.(result)
    } catch (error: any) {
      toast.error("Failed to register student", {
        description: error.message || "Please try again",
      })
    }
  }

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>Student Registration</CardTitle>
        <CardDescription>
          Complete all required information to register a new student and automatically create login accounts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Tabs value={currentTab} onValueChange={setCurrentTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="address">Address</TabsTrigger>
              <TabsTrigger value="parents">Parents</TabsTrigger>
              <TabsTrigger value="academic">Academic</TabsTrigger>
              <TabsTrigger value="review">Review</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    {...form.register("firstName")}
                    className={form.formState.errors.firstName ? "border-red-500" : ""}
                  />
                  {form.formState.errors.firstName && (
                    <p className="text-sm text-red-500">{form.formState.errors.firstName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    {...form.register("lastName")}
                    className={form.formState.errors.lastName ? "border-red-500" : ""}
                  />
                  {form.formState.errors.lastName && (
                    <p className="text-sm text-red-500">{form.formState.errors.lastName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...form.register("email")}
                    className={form.formState.errors.email ? "border-red-500" : ""}
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    {...form.register("phone")}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Date of Birth *</Label>
                  <Controller
                    name="dateOfBirth"
                    control={form.control}
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground",
                              form.formState.errors.dateOfBirth && "border-red-500"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(new Date(field.value), "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={field.value ? new Date(field.value) : undefined}
                            onSelect={(date) => field.onChange(date?.toISOString())}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                  {form.formState.errors.dateOfBirth && (
                    <p className="text-sm text-red-500">{form.formState.errors.dateOfBirth.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Gender *</Label>
                  <Controller
                    name="gender"
                    control={form.control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nationality">Nationality *</Label>
                  <Input
                    id="nationality"
                    {...form.register("nationality")}
                    className={form.formState.errors.nationality ? "border-red-500" : ""}
                  />
                  {form.formState.errors.nationality && (
                    <p className="text-sm text-red-500">{form.formState.errors.nationality.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="religion">Religion</Label>
                  <Input
                    id="religion"
                    {...form.register("religion")}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Controller
                    name="category"
                    control={form.control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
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
                    )}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="address" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="street">Street Address *</Label>
                  <Textarea
                    id="street"
                    {...form.register("street")}
                    className={form.formState.errors.street ? "border-red-500" : ""}
                  />
                  {form.formState.errors.street && (
                    <p className="text-sm text-red-500">{form.formState.errors.street.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    {...form.register("city")}
                    className={form.formState.errors.city ? "border-red-500" : ""}
                  />
                  {form.formState.errors.city && (
                    <p className="text-sm text-red-500">{form.formState.errors.city.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    {...form.register("state")}
                    className={form.formState.errors.state ? "border-red-500" : ""}
                  />
                  {form.formState.errors.state && (
                    <p className="text-sm text-red-500">{form.formState.errors.state.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zipCode">ZIP Code *</Label>
                  <Input
                    id="zipCode"
                    {...form.register("zipCode")}
                    className={form.formState.errors.zipCode ? "border-red-500" : ""}
                  />
                  {form.formState.errors.zipCode && (
                    <p className="text-sm text-red-500">{form.formState.errors.zipCode.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country *</Label>
                  <Input
                    id="country"
                    {...form.register("country")}
                    className={form.formState.errors.country ? "border-red-500" : ""}
                  />
                  {form.formState.errors.country && (
                    <p className="text-sm text-red-500">{form.formState.errors.country.message}</p>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="parents" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Father's Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="fatherName">Father's Name *</Label>
                    <Input
                      id="fatherName"
                      {...form.register("fatherName")}
                      className={form.formState.errors.fatherName ? "border-red-500" : ""}
                    />
                    {form.formState.errors.fatherName && (
                      <p className="text-sm text-red-500">{form.formState.errors.fatherName.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Mother's Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="motherName">Mother's Name *</Label>
                    <Input
                      id="motherName"
                      {...form.register("motherName")}
                      className={form.formState.errors.motherName ? "border-red-500" : ""}
                    />
                    {form.formState.errors.motherName && (
                      <p className="text-sm text-red-500">{form.formState.errors.motherName.message}</p>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Guardian Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guardianPhone">Guardian Phone *</Label>
                    <Input
                      id="guardianPhone"
                      {...form.register("guardianPhone")}
                      className={form.formState.errors.guardianPhone ? "border-red-500" : ""}
                    />
                    {form.formState.errors.guardianPhone && (
                      <p className="text-sm text-red-500">{form.formState.errors.guardianPhone.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guardianEmail">Guardian Email *</Label>
                    <Input
                      id="guardianEmail"
                      type="email"
                      {...form.register("guardianEmail")}
                      className={form.formState.errors.guardianEmail ? "border-red-500" : ""}
                    />
                    {form.formState.errors.guardianEmail && (
                      <p className="text-sm text-red-500">{form.formState.errors.guardianEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="academic" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="grade">Grade *</Label>
                  <Input
                    id="grade"
                    {...form.register("grade")}
                    className={form.formState.errors.grade ? "border-red-500" : ""}
                  />
                  {form.formState.errors.grade && (
                    <p className="text-sm text-red-500">{form.formState.errors.grade.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="section">Section *</Label>
                  <Input
                    id="section"
                    {...form.register("section")}
                    className={form.formState.errors.section ? "border-red-500" : ""}
                  />
                  {form.formState.errors.section && (
                    <p className="text-sm text-red-500">{form.formState.errors.section.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rollNumber">Roll Number *</Label>
                  <Input
                    id="rollNumber"
                    {...form.register("rollNumber")}
                    className={form.formState.errors.rollNumber ? "border-red-500" : ""}
                  />
                  {form.formState.errors.rollNumber && (
                    <p className="text-sm text-red-500">{form.formState.errors.rollNumber.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Admission Date *</Label>
                  <Controller
                    name="admissionDate"
                    control={form.control}
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground",
                              form.formState.errors.admissionDate && "border-red-500"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(new Date(field.value), "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={field.value ? new Date(field.value) : undefined}
                            onSelect={(date) => field.onChange(date?.toISOString())}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                  {form.formState.errors.admissionDate && (
                    <p className="text-sm text-red-500">{form.formState.errors.admissionDate.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admissionNumber">Admission Number *</Label>
                  <Input
                    id="admissionNumber"
                    {...form.register("admissionNumber")}
                    className={form.formState.errors.admissionNumber ? "border-red-500" : ""}
                  />
                  {form.formState.errors.admissionNumber && (
                    <p className="text-sm text-red-500">{form.formState.errors.admissionNumber.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="academicYear">Academic Year *</Label>
                  <Input
                    id="academicYear"
                    {...form.register("academicYear")}
                    className={form.formState.errors.academicYear ? "border-red-500" : ""}
                  />
                  {form.formState.errors.academicYear && (
                    <p className="text-sm text-red-500">{form.formState.errors.academicYear.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="totalFee">Total Fee *</Label>
                  <Input
                    id="totalFee"
                    type="number"
                    {...form.register("totalFee", { valueAsNumber: true })}
                    className={form.formState.errors.totalFee ? "border-red-500" : ""}
                  />
                  {form.formState.errors.totalFee && (
                    <p className="text-sm text-red-500">{form.formState.errors.totalFee.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Controller
                      name="isHostelite"
                      control={form.control}
                      render={({ field }) => (
                        <Checkbox
                          id="isHostelite"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      )}
                    />
                    <Label htmlFor="isHostelite">Hostel Student</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Tags</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => removeTag(tag)}
                      />
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a tag..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  />
                  <Button type="button" variant="outline" onClick={addTag}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="review" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p><strong>Name:</strong> {form.watch("firstName")} {form.watch("lastName")}</p>
                    <p><strong>Email:</strong> {form.watch("email")}</p>
                    <p><strong>Gender:</strong> {form.watch("gender")}</p>
                    <p><strong>Nationality:</strong> {form.watch("nationality")}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Academic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p><strong>Grade:</strong> {form.watch("grade")}</p>
                    <p><strong>Section:</strong> {form.watch("section")}</p>
                    <p><strong>Roll Number:</strong> {form.watch("rollNumber")}</p>
                    <p><strong>Academic Year:</strong> {form.watch("academicYear")}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Guardian Contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p><strong>Phone:</strong> {form.watch("guardianPhone")}</p>
                    <p><strong>Email:</strong> {form.watch("guardianEmail")}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Fee Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p><strong>Total Fee:</strong> ₹{form.watch("totalFee")}</p>
                    <p><strong>Hostel:</strong> {form.watch("isHostelite") ? "Yes" : "No"}</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between pt-6">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <div className="flex gap-2">
              {currentTab !== "personal" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const tabs = ["personal", "address", "parents", "academic", "review"]
                    const currentIndex = tabs.indexOf(currentTab)
                    if (currentIndex > 0) {
                      setCurrentTab(tabs[currentIndex - 1])
                    }
                  }}
                >
                  Previous
                </Button>
              )}
              {currentTab !== "review" ? (
                <Button
                  type="button"
                  onClick={() => {
                    const tabs = ["personal", "address", "parents", "academic", "review"]
                    const currentIndex = tabs.indexOf(currentTab)
                    if (currentIndex < tabs.length - 1) {
                      setCurrentTab(tabs[currentIndex + 1])
                    }
                  }}
                >
                  Next
                </Button>
              ) : (
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Registering..." : "Register Student"}
                </Button>
              )}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
