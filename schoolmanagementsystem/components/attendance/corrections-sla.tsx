"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Clock, AlertTriangle, CheckCircle, XCircle } from "lucide-react"

interface CorrectionRequest {
  id: string
  student: string
  class: string
  date: string
  original: string
  requested: string
  reason: string
  requestedBy: string
  requestedAt: Date
  slaHours: number
  priority: "low" | "medium" | "high"
  status: "pending" | "approved" | "rejected"
}

const mockCorrections: CorrectionRequest[] = [
  {
    id: "corr-001",
    student: "John Doe",
    class: "Grade 10-A",
    date: "2024-01-15",
    original: "Absent",
    requested: "Present",
    reason: "Medical appointment verified with doctor's note",
    requestedBy: "Sarah Johnson (Teacher)",
    requestedAt: new Date(Date.now() - 22 * 60 * 60 * 1000), // 22 hours ago
    slaHours: 24,
    priority: "high",
    status: "pending",
  },
  {
    id: "corr-002",
    student: "Jane Smith",
    class: "Grade 10-A",
    date: "2024-01-14",
    original: "Late",
    requested: "Present",
    reason: "Transportation delay due to weather",
    requestedBy: "Mike Wilson (Teacher)",
    requestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    slaHours: 48,
    priority: "medium",
    status: "pending",
  },
]

export function CorrectionsSLA() {
  const [corrections, setCorrections] = useState<CorrectionRequest[]>(mockCorrections)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000) // Update every minute
    return () => clearInterval(timer)
  }, [])

  const calculateTimeRemaining = (requestedAt: Date, slaHours: number) => {
    const slaDeadline = new Date(requestedAt.getTime() + slaHours * 60 * 60 * 1000)
    const remaining = slaDeadline.getTime() - currentTime.getTime()
    return {
      totalMs: remaining,
      hours: Math.floor(remaining / (1000 * 60 * 60)),
      minutes: Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60)),
      isOverdue: remaining < 0,
    }
  }

  const getSLAProgress = (requestedAt: Date, slaHours: number) => {
    const elapsed = currentTime.getTime() - requestedAt.getTime()
    const total = slaHours * 60 * 60 * 1000
    return Math.min((elapsed / total) * 100, 100)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const handleApprove = (id: string) => {
    setCorrections((prev) => prev.map((c) => (c.id === id ? { ...c, status: "approved" } : c)))
  }

  const handleReject = (id: string) => {
    setCorrections((prev) => prev.map((c) => (c.id === id ? { ...c, status: "rejected" } : c)))
  }

  const overdueCorrections = corrections.filter((c) => {
    const timeRemaining = calculateTimeRemaining(c.requestedAt, c.slaHours)
    return timeRemaining.isOverdue && c.status === "pending"
  })

  return (
    <div className="space-y-6">
      {/* SLA Escalation Banner */}
      {overdueCorrections.length > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>SLA Breach Alert:</strong> {overdueCorrections.length} correction request(s) are overdue and require
            immediate attention.
          </AlertDescription>
        </Alert>
      )}

      {/* Corrections List */}
      <div className="space-y-4">
        {corrections.map((correction) => {
          const timeRemaining = calculateTimeRemaining(correction.requestedAt, correction.slaHours)
          const progress = getSLAProgress(correction.requestedAt, correction.slaHours)

          return (
            <Card
              key={correction.id}
              className={timeRemaining.isOverdue && correction.status === "pending" ? "border-red-200" : ""}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{correction.student}</CardTitle>
                    <CardDescription>
                      {correction.class} - {correction.date} - Requested by {correction.requestedBy}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(correction.priority)}`} />
                    <Badge variant="outline" className="capitalize">
                      {correction.priority}
                    </Badge>
                    {correction.status === "pending" && (
                      <Badge variant={timeRemaining.isOverdue ? "destructive" : "secondary"}>
                        {timeRemaining.isOverdue ? "OVERDUE" : "PENDING"}
                      </Badge>
                    )}
                    {correction.status === "approved" && (
                      <Badge className="bg-green-500">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        APPROVED
                      </Badge>
                    )}
                    {correction.status === "rejected" && (
                      <Badge variant="destructive">
                        <XCircle className="h-3 w-3 mr-1" />
                        REJECTED
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-medium mb-2">Attendance Change</h4>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-red-50 text-red-700">
                        {correction.original}
                      </Badge>
                      <span>→</span>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {correction.requested}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Reason</h4>
                    <p className="text-sm text-muted-foreground">{correction.reason}</p>
                  </div>
                </div>

                {correction.status === "pending" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        SLA Timer
                      </span>
                      <span className={timeRemaining.isOverdue ? "text-red-600 font-medium" : "text-muted-foreground"}>
                        {timeRemaining.isOverdue
                          ? `Overdue by ${Math.abs(timeRemaining.hours)}h ${Math.abs(timeRemaining.minutes)}m`
                          : `${timeRemaining.hours}h ${timeRemaining.minutes}m remaining`}
                      </span>
                    </div>
                    <Progress value={progress} className={`h-2 ${timeRemaining.isOverdue ? "bg-red-100" : ""}`} />
                  </div>
                )}

                {correction.status === "pending" && (
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => handleApprove(correction.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleReject(correction.id)}>
                      <XCircle className="h-3 w-3 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
