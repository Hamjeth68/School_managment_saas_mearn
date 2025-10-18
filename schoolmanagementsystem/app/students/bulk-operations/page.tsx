"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { StudentService } from "@/lib/services/student-service"
import { Upload, Download, CheckCircle, FileSpreadsheet, Mail, MessageSquare } from "lucide-react"
import type { Student } from "@/types/student"

export default function BulkOperationsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [operation, setOperation] = useState<string>("")
  const [bulkData, setBulkData] = useState<any>({})
  const [progress, setProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState<any>(null)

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

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedStudents(students.map((s) => s.id))
    } else {
      setSelectedStudents([])
    }
  }

  const handleSelectStudent = (studentId: string, checked: boolean) => {
    if (checked) {
      setSelectedStudents((prev) => [...prev, studentId])
    } else {
      setSelectedStudents((prev) => prev.filter((id) => id !== studentId))
    }
  }

  const handleBulkOperation = async () => {
    if (!operation || selectedStudents.length === 0) return

    setIsProcessing(true)
    setProgress(0)

    try {
      const operationData = {
        operation,
        studentIds: selectedStudents,
        data: bulkData,
        performedBy: "current-user", // In production, get from auth context
      }

      // Simulate progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval)
            return prev
          }
          return prev + 10
        })
      }, 500)

      const result = await StudentService.performBulkOperation(operationData)
      setProgress(100)
      setResults(result)

      // Reset form
      setSelectedStudents([])
      setOperation("")
      setBulkData({})

      // Reload students to reflect changes
      await loadStudents()
    } catch (error) {
      console.error("Error performing bulk operation:", error)
    } finally {
      setIsProcessing(false)
      setTimeout(() => setProgress(0), 2000)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsProcessing(true)
    try {
      // In production, this would upload and process the file
      console.log("Processing file:", file.name)
      // Simulate processing
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setResults({
        success: true,
        processed: 150,
        errors: 5,
        message: "Bulk import completed successfully",
      })
    } catch (error) {
      console.error("Error uploading file:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadTemplate = (type: string) => {
    // In production, this would download the actual template
    console.log(`Downloading ${type} template`)
  }

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Bulk Operations</h1>
          <p className="text-muted-foreground">Perform operations on multiple students simultaneously</p>
        </div>
      </div>

      <Tabs defaultValue="select" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="select">Select Students</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
          <TabsTrigger value="import">Import/Export</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
        </TabsList>

        <TabsContent value="select" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Select Students</CardTitle>
              <CardDescription>Choose students for bulk operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="select-all"
                    checked={selectedStudents.length === students.length}
                    onCheckedChange={handleSelectAll}
                  />
                  <Label htmlFor="select-all" className="font-medium">
                    Select All ({students.length} students)
                  </Label>
                </div>

                <div className="border rounded-lg max-h-96 overflow-y-auto">
                  <div className="space-y-2 p-4">
                    {students.map((student) => (
                      <div key={student.id} className="flex items-center space-x-3 p-2 hover:bg-muted rounded">
                        <Checkbox
                          id={student.id}
                          checked={selectedStudents.includes(student.id)}
                          onCheckedChange={(checked) => handleSelectStudent(student.id, checked as boolean)}
                        />
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
                            {student.firstName.charAt(0)}
                            {student.lastName.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">
                              {student.firstName} {student.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {student.studentId} • Grade {student.academicInfo.grade}-{student.academicInfo.section}
                            </p>
                          </div>
                          <Badge className={getStatusColor(student.academicInfo.status)} variant="outline">
                            {student.academicInfo.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedStudents.length > 0 && (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle>Students Selected</AlertTitle>
                    <AlertDescription>
                      {selectedStudents.length} students selected for bulk operations.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bulk Operations</CardTitle>
              <CardDescription>Perform operations on selected students</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Operation Type</Label>
                  <Select value={operation} onValueChange={setOperation}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select operation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="update-grade">Update Grade</SelectItem>
                      <SelectItem value="update-section">Update Section</SelectItem>
                      <SelectItem value="update-status">Update Status</SelectItem>
                      <SelectItem value="update-fees">Update Fee Structure</SelectItem>
                      <SelectItem value="generate-reports">Generate Report Cards</SelectItem>
                      <SelectItem value="send-notifications">Send Notifications</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {operation === "update-grade" && (
                  <div className="space-y-2">
                    <Label>New Grade</Label>
                    <Select
                      value={bulkData.grade || ""}
                      onValueChange={(value) => setBulkData({ ...bulkData, grade: value })}
                    >
                      <SelectTrigger>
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
                )}

                {operation === "update-section" && (
                  <div className="space-y-2">
                    <Label>New Section</Label>
                    <Select
                      value={bulkData.section || ""}
                      onValueChange={(value) => setBulkData({ ...bulkData, section: value })}
                    >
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
                )}

                {operation === "update-status" && (
                  <div className="space-y-2">
                    <Label>New Status</Label>
                    <Select
                      value={bulkData.status || ""}
                      onValueChange={(value) => setBulkData({ ...bulkData, status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="graduated">Graduated</SelectItem>
                        <SelectItem value="transferred">Transferred</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {operation === "send-notifications" && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Message Title</Label>
                      <Input
                        placeholder="Enter message title"
                        value={bulkData.title || ""}
                        onChange={(e) => setBulkData({ ...bulkData, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Message Content</Label>
                      <Textarea
                        placeholder="Enter your message..."
                        value={bulkData.message || ""}
                        onChange={(e) => setBulkData({ ...bulkData, message: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </div>
                )}
              </div>

              {selectedStudents.length > 0 && operation && (
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Ready to process</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedStudents.length} students selected for {operation}
                      </p>
                    </div>
                    <Button onClick={handleBulkOperation} disabled={isProcessing} className="min-w-32">
                      {isProcessing ? "Processing..." : "Execute Operation"}
                    </Button>
                  </div>

                  {isProcessing && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Processing...</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} />
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="import" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Import Students</CardTitle>
                <CardDescription>Upload student data from Excel or CSV files</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <div className="space-y-2">
                    <h3 className="font-semibold">Upload Student Data</h3>
                    <p className="text-sm text-muted-foreground">Support for Excel (.xlsx) and CSV files</p>
                    <div className="flex items-center justify-center space-x-2">
                      <Button variant="outline" onClick={() => downloadTemplate("student-import")}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Template
                      </Button>
                      <Label htmlFor="file-upload" className="cursor-pointer">
                        <Button asChild>
                          <span>
                            <Upload className="mr-2 h-4 w-4" />
                            Choose File
                          </span>
                        </Button>
                      </Label>
                      <Input
                        id="file-upload"
                        type="file"
                        accept=".xlsx,.csv"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>

                {isProcessing && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Processing file...</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Export Students</CardTitle>
                <CardDescription>Download student data in various formats</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export to Excel
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Export to CSV
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Export to PDF
                  </Button>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">Export Options</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="include-photos" />
                      <Label htmlFor="include-photos" className="text-sm">
                        Include student photos
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="include-parents" />
                      <Label htmlFor="include-parents" className="text-sm">
                        Include parent information
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="include-fees" />
                      <Label htmlFor="include-fees" className="text-sm">
                        Include fee details
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="communication" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mass Communication</CardTitle>
              <CardDescription>Send messages to multiple students and parents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Email Campaign</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Subject</Label>
                      <Input placeholder="Email subject" />
                    </div>
                    <div className="space-y-2">
                      <Label>Message</Label>
                      <Textarea placeholder="Email content..." rows={4} />
                    </div>
                    <Button className="w-full">
                      <Mail className="mr-2 h-4 w-4" />
                      Send Email to {selectedStudents.length} Recipients
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">SMS Campaign</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Message</Label>
                      <Textarea placeholder="SMS content (160 characters max)..." rows={3} maxLength={160} />
                    </div>
                    <div className="text-xs text-muted-foreground">Character count: 0/160</div>
                    <Button className="w-full">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Send SMS to {selectedStudents.length} Recipients
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Results */}
      {results && (
        <Alert className={results.success ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Operation Complete</AlertTitle>
          <AlertDescription>
            {results.message}
            {results.processed && (
              <div className="mt-2 text-sm">
                Processed: {results.processed} records
                {results.errors > 0 && ` • Errors: ${results.errors}`}
              </div>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Summary */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{selectedStudents.length} students selected</span>
            <span>Total students: {students.length}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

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
