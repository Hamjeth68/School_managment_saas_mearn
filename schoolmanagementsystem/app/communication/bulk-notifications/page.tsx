"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export default function BulkNotificationsPage() {
  const [sending, setSending] = useState(false)

  function onSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    // ... send to API
    setTimeout(() => {
      setSending(false)
      alert("Bulk notification queued")
    }, 800)
  }

  return (
    <main className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Bulk Notifications</h1>
          <p className="text-muted-foreground">Send announcements to targeted audiences.</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/communication">Communication Hub</Link>
        </Button>
      </header>

      <Card asChild>
        <form onSubmit={onSend}>
          <CardHeader>
            <CardTitle>Compose</CardTitle>
            <CardDescription>Choose recipients and write your message.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label>Audience</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-students">All Students</SelectItem>
                  <SelectItem value="all-parents">All Parents</SelectItem>
                  <SelectItem value="all-teachers">All Teachers</SelectItem>
                  <SelectItem value="custom">Custom Group</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Channel</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select channel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="sms">SMS</SelectItem>
                  <SelectItem value="push">Push</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="Subject line" />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" rows={6} placeholder="Write your message..." />
            </div>
            <div className="flex items-center gap-3 md:col-span-2">
              <Switch id="schedule" />
              <Label htmlFor="schedule">Schedule for later</Label>
            </div>
            <div className="flex justify-end gap-2 md:col-span-2">
              <Button asChild variant="outline">
                <Link href="/communication">Cancel</Link>
              </Button>
              <Button type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send Now"}
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </main>
  )
}
