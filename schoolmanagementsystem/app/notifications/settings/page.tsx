"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Bell, Mail, MessageSquare, Phone, Smartphone, Clock, Save, FileText, Eye } from "lucide-react"
import Link from "next/link"

interface NotificationSettings {
  channels: {
    inApp: boolean
    email: boolean
    sms: boolean
    whatsapp: boolean
    push: boolean
  }
  types: {
    system: boolean
    finance: boolean
    attendance: boolean
    assignments: boolean
    exams: boolean
    messages: boolean
    announcements: boolean
  }
  quietHours: {
    enabled: boolean
    startTime: string
    endTime: string
    timezone: string
  }
  frequency: {
    immediate: boolean
    digest: boolean
    digestTime: string
  }
}

const defaultSettings: NotificationSettings = {
  channels: {
    inApp: true,
    email: true,
    sms: false,
    whatsapp: false,
    push: true,
  },
  types: {
    system: true,
    finance: true,
    attendance: true,
    assignments: true,
    exams: true,
    messages: true,
    announcements: true,
  },
  quietHours: {
    enabled: true,
    startTime: "22:00",
    endTime: "07:00",
    timezone: "America/New_York",
  },
  frequency: {
    immediate: true,
    digest: false,
    digestTime: "08:00",
  },
}

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState<NotificationSettings>(defaultSettings)
  const [showTemplates, setShowTemplates] = useState(false)

  const handleSave = () => {
    // Save settings logic here
    console.log("Notification settings saved:", settings)
  }

  const updateChannelSetting = (channel: keyof NotificationSettings["channels"], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      channels: { ...prev.channels, [channel]: value },
    }))
  }

  const updateTypeSetting = (type: keyof NotificationSettings["types"], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      types: { ...prev.types, [type]: value },
    }))
  }

  const updateQuietHours = (field: keyof NotificationSettings["quietHours"], value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      quietHours: { ...prev.quietHours, [field]: value },
    }))
  }

  const templates = [
    {
      id: "fee_reminder",
      name: "Fee Payment Reminder",
      category: "Finance",
      template:
        "Dear {{parent_name}}, your child {{student_name}}'s {{fee_type}} fee of ₹{{due_amount}} is due on {{due_date}}. Please make the payment to avoid late charges.",
      variables: ["parent_name", "student_name", "fee_type", "due_amount", "due_date"],
    },
    {
      id: "attendance_alert",
      name: "Attendance Alert",
      category: "Attendance",
      template: "{{student_name}} was marked {{attendance_status}} in {{subject}} class on {{date}} at {{time}}.",
      variables: ["student_name", "attendance_status", "subject", "date", "time"],
    },
    {
      id: "assignment_due",
      name: "Assignment Due Reminder",
      category: "Assignments",
      template:
        "Reminder: {{assignment_name}} for {{subject}} is due on {{due_date}}. Please submit before {{due_time}} to avoid penalties.",
      variables: ["assignment_name", "subject", "due_date", "due_time"],
    },
    {
      id: "exam_schedule",
      name: "Exam Schedule Notification",
      category: "Exams",
      template:
        "{{exam_name}} for {{subject}} is scheduled on {{exam_date}} from {{start_time}} to {{end_time}} in {{venue}}.",
      variables: ["exam_name", "subject", "exam_date", "start_time", "end_time", "venue"],
    },
    {
      id: "system_maintenance",
      name: "System Maintenance",
      category: "System",
      template:
        "System maintenance is scheduled from {{start_time}} to {{end_time}} on {{date}}. Services may be temporarily unavailable.",
      variables: ["start_time", "end_time", "date"],
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Notification Settings</h1>
            <p className="text-muted-foreground">Customize how and when you receive notifications</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link href="/notifications">
                <Bell className="h-4 w-4 mr-2" />
                Back to Notifications
              </Link>
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>

      <Tabs defaultValue="channels" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="channels">Channels</TabsTrigger>
          <TabsTrigger value="types">Types</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="channels" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Channels
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-blue-600" />
                    <div>
                      <Label htmlFor="inApp">In-App Notifications</Label>
                      <p className="text-sm text-muted-foreground">Show notifications within the application</p>
                    </div>
                  </div>
                  <Switch
                    id="inApp"
                    checked={settings.channels.inApp}
                    onCheckedChange={(checked) => updateChannelSetting("inApp", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-green-600" />
                    <div>
                      <Label htmlFor="email">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                  </div>
                  <Switch
                    id="email"
                    checked={settings.channels.email}
                    onCheckedChange={(checked) => updateChannelSetting("email", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-orange-600" />
                    <div>
                      <Label htmlFor="sms">SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via SMS</p>
                    </div>
                  </div>
                  <Switch
                    id="sms"
                    checked={settings.channels.sms}
                    onCheckedChange={(checked) => updateChannelSetting("sms", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-green-500" />
                    <div>
                      <Label htmlFor="whatsapp">WhatsApp Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via WhatsApp</p>
                    </div>
                  </div>
                  <Switch
                    id="whatsapp"
                    checked={settings.channels.whatsapp}
                    onCheckedChange={(checked) => updateChannelSetting("whatsapp", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-purple-600" />
                    <div>
                      <Label htmlFor="push">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                    </div>
                  </div>
                  <Switch
                    id="push"
                    checked={settings.channels.push}
                    onCheckedChange={(checked) => updateChannelSetting("push", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="types" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(settings.types).map(([type, enabled]) => (
                  <div key={type} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <Label htmlFor={type} className="capitalize font-medium">
                        {type.replace(/([A-Z])/g, " $1").trim()}
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        {type === "system" && "System updates and maintenance alerts"}
                        {type === "finance" && "Fee payments and financial notifications"}
                        {type === "attendance" && "Attendance alerts and reports"}
                        {type === "assignments" && "Assignment submissions and deadlines"}
                        {type === "exams" && "Exam schedules and results"}
                        {type === "messages" && "Direct messages and communications"}
                        {type === "announcements" && "School announcements and updates"}
                      </p>
                    </div>
                    <Switch
                      id={type}
                      checked={enabled}
                      onCheckedChange={(checked) =>
                        updateTypeSetting(type as keyof NotificationSettings["types"], checked)
                      }
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Quiet Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="quietHours">Enable Quiet Hours</Label>
                  <p className="text-sm text-muted-foreground">
                    Suppress non-urgent notifications during specified hours
                  </p>
                </div>
                <Switch
                  id="quietHours"
                  checked={settings.quietHours.enabled}
                  onCheckedChange={(checked) => updateQuietHours("enabled", checked)}
                />
              </div>

              {settings.quietHours.enabled && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <Select
                      value={settings.quietHours.startTime}
                      onValueChange={(value) => updateQuietHours("startTime", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => {
                          const hour = i.toString().padStart(2, "0")
                          return (
                            <SelectItem key={hour} value={`${hour}:00`}>
                              {hour}:00
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time</Label>
                    <Select
                      value={settings.quietHours.endTime}
                      onValueChange={(value) => updateQuietHours("endTime", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => {
                          const hour = i.toString().padStart(2, "0")
                          return (
                            <SelectItem key={hour} value={`${hour}:00`}>
                              {hour}:00
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select
                      value={settings.quietHours.timezone}
                      onValueChange={(value) => updateQuietHours("timezone", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/New_York">Eastern Time</SelectItem>
                        <SelectItem value="America/Chicago">Central Time</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time</SelectItem>
                        <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notification Frequency</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="immediate">Immediate Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive notifications as they happen</p>
                </div>
                <Switch
                  id="immediate"
                  checked={settings.frequency.immediate}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      frequency: { ...prev.frequency, immediate: checked },
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="digest">Daily Digest</Label>
                  <p className="text-sm text-muted-foreground">Receive a summary of notifications once daily</p>
                </div>
                <Switch
                  id="digest"
                  checked={settings.frequency.digest}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      frequency: { ...prev.frequency, digest: checked },
                    }))
                  }
                />
              </div>

              {settings.frequency.digest && (
                <div className="space-y-2 pt-4 border-t">
                  <Label htmlFor="digestTime">Digest Time</Label>
                  <Select
                    value={settings.frequency.digestTime}
                    onValueChange={(value) =>
                      setSettings((prev) => ({
                        ...prev,
                        frequency: { ...prev.frequency, digestTime: value },
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="08:00">8:00 AM</SelectItem>
                      <SelectItem value="12:00">12:00 PM</SelectItem>
                      <SelectItem value="18:00">6:00 PM</SelectItem>
                      <SelectItem value="20:00">8:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Notification Templates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template) => (
                  <div key={template.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{template.name}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {template.category}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                    <div className="bg-muted/50 p-3 rounded text-sm">{template.template}</div>
                    <div className="flex flex-wrap gap-1">
                      <span className="text-xs text-muted-foreground">Variables:</span>
                      {template.variables.map((variable) => (
                        <Badge key={variable} variant="outline" className="text-xs">
                          {`{{${variable}}}`}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </AdminLayout>
  )
}
