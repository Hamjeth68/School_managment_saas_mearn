"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Eye, MessageSquare, CheckCircle, Clock, Users } from "lucide-react"

interface ModerationItem {
  id: string
  studentName: string
  examTitle: string
  question: string
  studentAnswer: string
  marker1: {
    name: string
    score: number
    feedback: string
    timestamp: Date
  }
  marker2: {
    name: string
    score: number
    feedback: string
    timestamp: Date
  }
  maxMarks: number
  status: "pending" | "resolved" | "escalated"
  conflictReason: string
  priority: "low" | "medium" | "high"
  createdAt: Date
}

const mockModerationItems: ModerationItem[] = [
  {
    id: "mod1",
    studentName: "Alice Johnson",
    examTitle: "Mathematics Final Exam",
    question: "Solve the quadratic equation: x² - 5x + 6 = 0",
    studentAnswer: "Using the quadratic formula: x = (5 ± √(25-24))/2 = (5 ± 1)/2. So x = 3 or x = 2.",
    marker1: {
      name: "Dr. Smith",
      score: 8,
      feedback: "Correct method and answer, but could show more working steps.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    marker2: {
      name: "Prof. Johnson",
      score: 6,
      feedback: "Answer is correct but lacks detailed explanation of the quadratic formula derivation.",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    maxMarks: 10,
    status: "pending",
    conflictReason: "Score difference > 20%",
    priority: "medium",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
]

export function ModerationQueue() {
  const [items, setItems] = useState<ModerationItem[]>(mockModerationItems)
  const [selectedItem, setSelectedItem] = useState<ModerationItem | null>(null)
  const [resolution, setResolution] = useState("")
  const [finalScore, setFinalScore] = useState("")

  const handleResolve = (itemId: string, finalScore: number, resolution: string) => {
    setItems(items.map((item) => (item.id === itemId ? { ...item, status: "resolved" as const } : item)))
    setSelectedItem(null)
    setResolution("")
    setFinalScore("")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "escalated":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Moderation Queue</h2>
          <p className="text-muted-foreground">Resolve marking conflicts and dual marking discrepancies</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-orange-50">
            {items.filter((i) => i.status === "pending").length} Pending
          </Badge>
          <Badge variant="outline" className="bg-red-50">
            {items.filter((i) => i.status === "escalated").length} Escalated
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">Pending ({items.filter((i) => i.status === "pending").length})</TabsTrigger>
          <TabsTrigger value="escalated">
            Escalated ({items.filter((i) => i.status === "escalated").length})
          </TabsTrigger>
          <TabsTrigger value="resolved">Resolved ({items.filter((i) => i.status === "resolved").length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {items
            .filter((i) => i.status === "pending")
            .map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{item.studentName}</h3>
                        <p className="text-muted-foreground">{item.examTitle}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getPriorityColor(item.priority)}>{item.priority} priority</Badge>
                          <Badge variant="outline">
                            <Clock className="mr-1 h-3 w-3" />
                            {Math.floor((Date.now() - item.createdAt.getTime()) / (1000 * 60 * 60))}h ago
                          </Badge>
                        </div>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" onClick={() => setSelectedItem(item)}>
                            <Eye className="mr-2 h-4 w-4" />
                            Review
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Moderation Review - {item.studentName}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6">
                            {/* Question & Answer */}
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <Label className="text-base font-semibold">Question</Label>
                                <Card className="mt-2">
                                  <CardContent className="pt-4">
                                    <p>{item.question}</p>
                                    <Badge variant="outline" className="mt-2">
                                      Max: {item.maxMarks} marks
                                    </Badge>
                                  </CardContent>
                                </Card>
                              </div>
                              <div>
                                <Label className="text-base font-semibold">Student Answer</Label>
                                <Card className="mt-2">
                                  <CardContent className="pt-4">
                                    <p>{item.studentAnswer}</p>
                                  </CardContent>
                                </Card>
                              </div>
                            </div>

                            {/* Side-by-side Marking Comparison */}
                            <div>
                              <Label className="text-base font-semibold mb-4 block">Marking Comparison</Label>
                              <div className="grid grid-cols-2 gap-6">
                                <Card className="border-blue-200">
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-base flex items-center gap-2">
                                      <Users className="h-4 w-4" />
                                      {item.marker1.name}
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="flex items-center gap-2">
                                      <Badge variant="secondary" className="text-lg px-3 py-1">
                                        {item.marker1.score}/{item.maxMarks}
                                      </Badge>
                                      <span className="text-sm text-muted-foreground">
                                        {Math.round((item.marker1.score / item.maxMarks) * 100)}%
                                      </span>
                                    </div>
                                    <div>
                                      <Label className="text-sm">Feedback</Label>
                                      <p className="text-sm mt-1">{item.marker1.feedback}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                      Marked {item.marker1.timestamp.toLocaleString()}
                                    </p>
                                  </CardContent>
                                </Card>

                                <Card className="border-green-200">
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-base flex items-center gap-2">
                                      <Users className="h-4 w-4" />
                                      {item.marker2.name}
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="flex items-center gap-2">
                                      <Badge variant="secondary" className="text-lg px-3 py-1">
                                        {item.marker2.score}/{item.maxMarks}
                                      </Badge>
                                      <span className="text-sm text-muted-foreground">
                                        {Math.round((item.marker2.score / item.maxMarks) * 100)}%
                                      </span>
                                    </div>
                                    <div>
                                      <Label className="text-sm">Feedback</Label>
                                      <p className="text-sm mt-1">{item.marker2.feedback}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                      Marked {item.marker2.timestamp.toLocaleString()}
                                    </p>
                                  </CardContent>
                                </Card>
                              </div>
                            </div>

                            {/* Conflict Details */}
                            <Card className="border-orange-200 bg-orange-50">
                              <CardContent className="pt-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                                  <span className="font-medium text-orange-800">Conflict Detected</span>
                                </div>
                                <p className="text-sm text-orange-700">{item.conflictReason}</p>
                                <p className="text-sm text-orange-700 mt-1">
                                  Score difference: {Math.abs(item.marker1.score - item.marker2.score)} marks (
                                  {Math.round(
                                    (Math.abs(item.marker1.score - item.marker2.score) / item.maxMarks) * 100,
                                  )}
                                  %)
                                </p>
                              </CardContent>
                            </Card>

                            {/* Resolution */}
                            <div className="space-y-4">
                              <Label className="text-base font-semibold">Resolution</Label>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Final Score</Label>
                                  <Input
                                    type="number"
                                    min="0"
                                    max={item.maxMarks}
                                    value={finalScore}
                                    onChange={(e) => setFinalScore(e.target.value)}
                                    placeholder={`0-${item.maxMarks}`}
                                  />
                                </div>
                                <div>
                                  <Label>Resolution Action</Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select action" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="accept-marker1">Accept Marker 1 Score</SelectItem>
                                      <SelectItem value="accept-marker2">Accept Marker 2 Score</SelectItem>
                                      <SelectItem value="average">Use Average Score</SelectItem>
                                      <SelectItem value="custom">Custom Score</SelectItem>
                                      <SelectItem value="escalate">Escalate to Senior</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div>
                                <Label>Resolution Notes</Label>
                                <Textarea
                                  value={resolution}
                                  onChange={(e) => setResolution(e.target.value)}
                                  placeholder="Explain your resolution decision..."
                                  rows={3}
                                />
                              </div>
                              <div className="flex justify-end gap-2">
                                <Button variant="outline">
                                  <MessageSquare className="mr-2 h-4 w-4" />
                                  Request Clarification
                                </Button>
                                <Button
                                  onClick={() => handleResolve(item.id, Number.parseInt(finalScore), resolution)}
                                  disabled={!finalScore || !resolution}
                                >
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Resolve Conflict
                                </Button>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-orange-500" />
                          <span className="font-medium">{item.conflictReason}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span>
                            Marker 1:{" "}
                            <strong>
                              {item.marker1.score}/{item.maxMarks}
                            </strong>
                          </span>
                          <span>
                            Marker 2:{" "}
                            <strong>
                              {item.marker2.score}/{item.maxMarks}
                            </strong>
                          </span>
                          <span className="text-red-600 font-medium">
                            Diff: {Math.abs(item.marker1.score - item.marker2.score)} marks
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="escalated">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <AlertTriangle className="mx-auto h-12 w-12 text-red-500 mb-4" />
                <h3 className="text-lg font-medium mb-2">No escalated items</h3>
                <p className="text-muted-foreground">Items requiring senior review will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resolved">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-lg font-medium mb-2">No resolved items</h3>
                <p className="text-muted-foreground">Resolved moderation conflicts will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
