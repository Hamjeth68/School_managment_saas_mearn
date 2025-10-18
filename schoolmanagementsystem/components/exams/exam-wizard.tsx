"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText, Users, Settings, CheckCircle } from "lucide-react"

interface ExamWizardProps {
  onComplete: (examData: any) => void
  onCancel: () => void
}

export function ExamWizard({ onComplete, onCancel }: ExamWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [examData, setExamData] = useState({
    title: "",
    description: "",
    classId: "",
    subjectId: "",
    examDate: "",
    startTime: "",
    duration: 60,
    maxMarks: 100,
    examType: "quiz",
    instructions: "",
    questions: [],
    settings: {
      shuffleQuestions: false,
      showResults: true,
      allowReview: true,
      timeLimit: true,
    },
  })

  const steps = [
    { id: 1, title: "Basic Info", icon: FileText },
    { id: 2, title: "Schedule", icon: Calendar },
    { id: 3, title: "Questions", icon: Users },
    { id: 4, title: "Settings", icon: Settings },
    { id: 5, title: "Review", icon: CheckCircle },
  ]

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleComplete = () => {
    onComplete(examData)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Exam Title</Label>
              <Input
                id="title"
                value={examData.title}
                onChange={(e) => setExamData({ ...examData, title: e.target.value })}
                placeholder="Enter exam title"
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={examData.description}
                onChange={(e) => setExamData({ ...examData, description: e.target.value })}
                placeholder="Enter exam description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="class">Class</Label>
                <Select
                  value={examData.classId}
                  onValueChange={(value) => setExamData({ ...examData, classId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="class-10a">Class 10-A</SelectItem>
                    <SelectItem value="class-10b">Class 10-B</SelectItem>
                    <SelectItem value="class-11a">Class 11-A</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Select
                  value={examData.subjectId}
                  onValueChange={(value) => setExamData({ ...examData, subjectId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="chemistry">Chemistry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="examType">Exam Type</Label>
                <Select
                  value={examData.examType}
                  onValueChange={(value) => setExamData({ ...examData, examType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quiz">Quiz</SelectItem>
                    <SelectItem value="midterm">Midterm</SelectItem>
                    <SelectItem value="final">Final</SelectItem>
                    <SelectItem value="unit-test">Unit Test</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="maxMarks">Maximum Marks</Label>
                <Input
                  id="maxMarks"
                  type="number"
                  value={examData.maxMarks}
                  onChange={(e) => setExamData({ ...examData, maxMarks: Number.parseInt(e.target.value) })}
                />
              </div>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="examDate">Exam Date</Label>
              <Input
                id="examDate"
                type="date"
                value={examData.examDate}
                onChange={(e) => setExamData({ ...examData, examDate: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={examData.startTime}
                  onChange={(e) => setExamData({ ...examData, startTime: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={examData.duration}
                  onChange={(e) => setExamData({ ...examData, duration: Number.parseInt(e.target.value) })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                value={examData.instructions}
                onChange={(e) => setExamData({ ...examData, instructions: e.target.value })}
                placeholder="Enter exam instructions for students"
                rows={4}
              />
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Question Bank</h3>
              <Button variant="outline" size="sm">
                Add Question
              </Button>
            </div>
            <div className="border rounded-lg p-4 text-center text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No questions added yet</p>
              <p className="text-sm">Click "Add Question" to start building your exam</p>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Exam Settings</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="shuffle">Shuffle Questions</Label>
                <input
                  type="checkbox"
                  id="shuffle"
                  checked={examData.settings.shuffleQuestions}
                  onChange={(e) =>
                    setExamData({
                      ...examData,
                      settings: { ...examData.settings, shuffleQuestions: e.target.checked },
                    })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="showResults">Show Results Immediately</Label>
                <input
                  type="checkbox"
                  id="showResults"
                  checked={examData.settings.showResults}
                  onChange={(e) =>
                    setExamData({
                      ...examData,
                      settings: { ...examData.settings, showResults: e.target.checked },
                    })
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="allowReview">Allow Review</Label>
                <input
                  type="checkbox"
                  id="allowReview"
                  checked={examData.settings.allowReview}
                  onChange={(e) =>
                    setExamData({
                      ...examData,
                      settings: { ...examData.settings, allowReview: e.target.checked },
                    })
                  }
                />
              </div>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Review & Confirm</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Title</Label>
                  <p className="font-medium">{examData.title}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Type</Label>
                  <Badge variant="outline">{examData.examType}</Badge>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Date & Time</Label>
                  <p className="font-medium">
                    {examData.examDate} at {examData.startTime}
                  </p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Duration</Label>
                  <p className="font-medium">{examData.duration} minutes</p>
                </div>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center">
          <FileText className="mr-2 h-5 w-5" />
          Create New Exam
        </CardTitle>
        <div className="flex items-center space-x-4 mt-4">
          {steps.map((step) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  currentStep >= step.id
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-muted-foreground text-muted-foreground"
                }`}
              >
                {currentStep > step.id ? <CheckCircle className="h-4 w-4" /> : <step.icon className="h-4 w-4" />}
              </div>
              <span className={`ml-2 text-sm ${currentStep >= step.id ? "text-foreground" : "text-muted-foreground"}`}>
                {step.title}
              </span>
              {step.id < steps.length && (
                <div className={`w-8 h-0.5 ml-4 ${currentStep > step.id ? "bg-primary" : "bg-muted"}`} />
              )}
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        {renderStepContent()}
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={currentStep === 1 ? onCancel : handlePrevious}>
            {currentStep === 1 ? "Cancel" : "Previous"}
          </Button>
          <Button onClick={currentStep === 5 ? handleComplete : handleNext}>
            {currentStep === 5 ? "Create Exam" : "Next"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
