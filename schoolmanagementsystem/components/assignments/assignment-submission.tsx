"use client"
import { useState } from "react"
import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, FileText, Clock, CheckCircle, AlertTriangle, Download } from "lucide-react"
import type { Assignment, AssignmentSubmission } from "@/types/academic"

interface AssignmentSubmissionProps {
  assignment: Assignment
  submissions: AssignmentSubmission[]
  userRole: string
  onSubmit?: (content: string, files: File[]) => void
  onGrade?: (submissionId: string, grade: number, feedback: string) => void
}

export function AssignmentSubmission({
  assignment,
  submissions,
  userRole,
  onSubmit,
  onGrade,
}: AssignmentSubmissionProps) {
  const [submissionContent, setSubmissionContent] = useState("")
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [gradingSubmission, setGradingSubmission] = useState<string | null>(null)
  const [grade, setGrade] = useState("")
  const [feedback, setFeedback] = useState("")

  const getStatusColor = (status: AssignmentSubmission["status"]) => {
    switch (status) {
      case "submitted":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "graded":
        return "bg-green-100 text-green-800 border-green-200"
      case "late":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "missing":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: AssignmentSubmission["status"]) => {
    switch (status) {
      case "submitted":
        return <Clock className="h-4 w-4" />
      case "graded":
        return <CheckCircle className="h-4 w-4" />
      case "late":
        return <AlertTriangle className="h-4 w-4" />
      case "missing":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files))
    }
  }

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(submissionContent, selectedFiles)
      setSubmissionContent("")
      setSelectedFiles([])
    }
  }

  const handleGradeSubmit = (submissionId: string) => {
    if (onGrade && grade) {
      onGrade(submissionId, Number.parseInt(grade), feedback)
      setGradingSubmission(null)
      setGrade("")
      setFeedback("")
    }
  }

  return (
    <div className="space-y-6">
      {/* Assignment Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            {assignment.title}
          </CardTitle>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Due: {assignment.dueDate.toLocaleDateString()}</span>
            <span>Points: {assignment.maxPoints}</span>
            <Badge
              className={
                assignment.status === "published" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
              }
            >
              {assignment.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">{assignment.description}</p>
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-medium mb-2">Instructions:</h4>
            <p className="text-sm">{assignment.instructions}</p>
          </div>
        </CardContent>
      </Card>

      {/* Student Submission Form */}
      {userRole === "student" && (
        <Card>
          <CardHeader>
            <CardTitle>Submit Assignment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Your Response</label>
              <Textarea
                value={submissionContent}
                onChange={(e) => setSubmissionContent(e.target.value)}
                placeholder="Enter your assignment response..."
                rows={6}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Attachments</label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Drag and drop files here, or click to select</p>
                <input type="file" multiple onChange={handleFileSelect} className="hidden" id="file-upload" />
                <Button variant="outline" size="sm" onClick={() => document.getElementById("file-upload")?.click()}>
                  Choose Files
                </Button>
              </div>
              {selectedFiles.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm font-medium">Selected files:</p>
                  <ul className="text-sm text-muted-foreground">
                    {selectedFiles.map((file, index) => (
                      <li key={index}>{file.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline">Save Draft</Button>
              <Button onClick={handleSubmit} disabled={!submissionContent.trim()}>
                Submit Assignment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submissions List (Teacher View) */}
      {(userRole === "teacher" || userRole === "admin") && (
        <Card>
          <CardHeader>
            <CardTitle>Student Submissions</CardTitle>
            <div className="text-sm text-muted-foreground">
              {submissions.length} submissions • {submissions.filter((s) => s.status === "graded").length} graded
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.map((submission) => (
                  <TableRow key={submission.id}>
                    <TableCell className="font-medium">{submission.studentName}</TableCell>
                    <TableCell>
                      {submission.submittedAt ? submission.submittedAt.toLocaleDateString() : "Not submitted"}
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(submission.status)} variant="outline">
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(submission.status)}
                          <span>{submission.status}</span>
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {submission.grade ? `${submission.grade}/${assignment.maxPoints}` : "Not graded"}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {submission.status === "submitted" && (
                          <Button size="sm" onClick={() => setGradingSubmission(submission.id)}>
                            Grade
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Grading Modal */}
            {gradingSubmission && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <Card className="w-full max-w-md">
                  <CardHeader>
                    <CardTitle>Grade Submission</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Grade (out of {assignment.maxPoints})</label>
                      <input
                        type="number"
                        max={assignment.maxPoints}
                        min="0"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Feedback</label>
                      <Textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Provide feedback to the student..."
                        rows={4}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setGradingSubmission(null)}>
                        Cancel
                      </Button>
                      <Button onClick={() => handleGradeSubmit(gradingSubmission)}>Submit Grade</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Plagiarism Check */}
      {(userRole === "teacher" || userRole === "admin") && (
        <Card>
          <CardHeader>
            <CardTitle>Plagiarism Detection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Plagiarism detection integration coming soon</p>
              <p className="text-sm">Connect with Turnitin, Copyscape, or similar services</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
