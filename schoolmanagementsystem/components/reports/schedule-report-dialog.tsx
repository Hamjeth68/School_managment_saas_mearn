"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Clock, Mail, MessageSquare, Bell } from "lucide-react"

interface ScheduleReportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  reportConfig: any
}

export function ScheduleReportDialog({ open, onOpenChange, reportConfig }: ScheduleReportDialogProps) {
  const [frequency, setFrequency] = useState("")
  const [time, setTime] = useState("09:00")
  const [recipients, setRecipients] = useState("")
  const [deliveryMethods, setDeliveryMethods] = useState<string[]>([])
  const [format, setFormat] = useState("pdf")

  const handleDeliveryMethodChange = (method: string, checked: boolean) => {
    if (checked) {
      setDeliveryMethods([...deliveryMethods, method])
    } else {
      setDeliveryMethods(deliveryMethods.filter((m) => m !== method))
    }
  }

  const handleSchedule = () => {
    const scheduledReport = {
      id: Date.now().toString(),
      config: reportConfig,
      frequency,
      time,
      recipients: recipients.split(",").map((r) => r.trim()),
      deliveryMethods,
      format,
      createdAt: new Date().toISOString(),
      nextRun: calculateNextRun(frequency, time),
    }

    console.log("Report scheduled:", scheduledReport)
    onOpenChange(false)
  }

  const calculateNextRun = (freq: string, schedTime: string) => {
    const now = new Date()
    const [hours, minutes] = schedTime.split(":").map(Number)

    switch (freq) {
      case "daily":
        const tomorrow = new Date(now)
        tomorrow.setDate(tomorrow.getDate() + 1)
        tomorrow.setHours(hours, minutes, 0, 0)
        return tomorrow.toISOString()
      case "weekly":
        const nextWeek = new Date(now)
        nextWeek.setDate(nextWeek.getDate() + 7)
        nextWeek.setHours(hours, minutes, 0, 0)
        return nextWeek.toISOString()
      case "monthly":
        const nextMonth = new Date(now)
        nextMonth.setMonth(nextMonth.getMonth() + 1)
        nextMonth.setHours(hours, minutes, 0, 0)
        return nextMonth.toISOString()
      default:
        return new Date().toISOString()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Schedule Report Delivery
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Report Configuration</Label>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Dataset: {reportConfig.dataset}</Badge>
              {reportConfig.fields?.length > 0 && <Badge variant="outline">{reportConfig.fields.length} fields</Badge>}
              <Badge variant="outline">Chart: {reportConfig.chartType}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="frequency">Frequency</Label>
              <Select value={frequency} onValueChange={setFrequency}>
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="time">Time</Label>
              <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>

          <div>
            <Label htmlFor="recipients">Recipients (comma-separated emails)</Label>
            <Input
              id="recipients"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              placeholder="admin@school.com, principal@school.com"
            />
          </div>

          <div>
            <Label>Delivery Methods</Label>
            <div className="space-y-2 mt-2">
              {[
                { id: "email", label: "Email", icon: Mail },
                { id: "sms", label: "SMS", icon: MessageSquare },
                { id: "push", label: "Push Notification", icon: Bell },
              ].map(({ id, label, icon: Icon }) => (
                <div key={id} className="flex items-center space-x-2">
                  <Checkbox
                    id={id}
                    checked={deliveryMethods.includes(id)}
                    onCheckedChange={(checked) => handleDeliveryMethodChange(id, checked as boolean)}
                  />
                  <label htmlFor={id} className="flex items-center gap-2 text-sm cursor-pointer">
                    <Icon className="h-4 w-4" />
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="format">Report Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="html">HTML</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSchedule} disabled={!frequency || !recipients.trim() || deliveryMethods.length === 0}>
            <Clock className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
