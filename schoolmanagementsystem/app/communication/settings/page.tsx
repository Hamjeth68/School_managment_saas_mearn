"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function CommunicationSettingsPage() {
  const [emailEnabled, setEmailEnabled] = useState(true)
  const [smsEnabled, setSmsEnabled] = useState(false)
  const [pushEnabled, setPushEnabled] = useState(true)

  return (
    <main className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Communication Settings</h1>
        <p className="text-muted-foreground">Manage messaging channels and preferences.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Channels</CardTitle>
          <CardDescription>Enable or disable channels globally.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <p className="text-sm text-muted-foreground">Send announcements through email.</p>
            </div>
            <Switch id="email" checked={emailEnabled} onCheckedChange={setEmailEnabled} />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="sms">SMS</Label>
              <p className="text-sm text-muted-foreground">Send short messages via SMS.</p>
            </div>
            <Switch id="sms" checked={smsEnabled} onCheckedChange={setSmsEnabled} />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="push">Push</Label>
              <p className="text-sm text-muted-foreground">Send push notifications.</p>
            </div>
            <Switch id="push" checked={pushEnabled} onCheckedChange={setPushEnabled} />
          </div>
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
