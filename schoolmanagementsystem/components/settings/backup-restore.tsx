"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, Upload, RefreshCw, Clock, Database, CalendarClock, Shield } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type DB = "supabase" | "neon" | "mongo"
interface BackupItem {
  id: string
  database: DB
  createdAt: string
  sizeMB: number
  status: "completed" | "failed" | "running"
  retentionDays: number
}

const mockBackups: BackupItem[] = [
  {
    id: "bkp_240901_001",
    database: "supabase",
    createdAt: "2025-09-01 03:20",
    sizeMB: 128,
    status: "completed",
    retentionDays: 30,
  },
  {
    id: "bkp_240901_002",
    database: "neon",
    createdAt: "2025-09-01 03:25",
    sizeMB: 460,
    status: "completed",
    retentionDays: 30,
  },
  {
    id: "bkp_240901_003",
    database: "mongo",
    createdAt: "2025-09-01 03:40",
    sizeMB: 98,
    status: "failed",
    retentionDays: 7,
  },
]

export function BackupRestore() {
  const [database, setDatabase] = useState<DB>("supabase")
  const [schedule, setSchedule] = useState({ enabled: true, cron: "0 3 * * *", retentionDays: 30 })
  const [backups, setBackups] = useState<BackupItem[]>(mockBackups)
  const [restoreId, setRestoreId] = useState("")

  const createBackup = () => {
    console.log("[v0] Create backup requested", { database })
    const id = `bkp_${Date.now()}`
    setBackups((prev) => [
      {
        id,
        database,
        createdAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        sizeMB: 200 + Math.floor(Math.random() * 200),
        status: "running",
        retentionDays: schedule.retentionDays,
      },
      ...prev,
    ])
    setTimeout(() => {
      setBackups((prev) => prev.map((b) => (b.id === id ? { ...b, status: "completed" } : b)))
    }, 1500)
  }

  const restoreFromId = () => {
    if (!restoreId) return
    console.log("[v0] Restore requested", { restoreId })
    alert(`Restore started for backup ${restoreId}`)
  }

  const uploadRestoreFile = () => {
    console.log("[v0] Restore from uploaded file (stub)")
    alert("Restore started from uploaded file")
  }

  const updateRetention = (days: number) => {
    setSchedule((s) => ({ ...s, retentionDays: days }))
    setBackups((prev) => prev.map((b) => ({ ...b, retentionDays: days })))
  }

  const statusBadge = (status: BackupItem["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600 text-white">Completed</Badge>
      case "running":
        return <Badge className="bg-blue-600 text-white">Running</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground text-balance">Backup & Restore</h1>
          <p className="text-muted-foreground">Safeguard data with on-demand and scheduled backups</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            <div>
              <CardTitle>Manual Backup</CardTitle>
              <CardDescription>Create a backup for a selected database</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-4 items-start">
          <div className="w-full md:w-64">
            <Label>Database</Label>
            <Select value={database} onValueChange={(v) => setDatabase(v as DB)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="supabase">Supabase (Postgres)</SelectItem>
                <SelectItem value="neon">Neon (Postgres)</SelectItem>
                <SelectItem value="mongo">MongoDB</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button onClick={createBackup}>
              <Download className="h-4 w-4 mr-2" />
              Create Backup
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5" />
            <div>
              <CardTitle>Schedule & Retention</CardTitle>
              <CardDescription>Automate backups and keep only what you need</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Enabled</Label>
            <Select
              value={schedule.enabled ? "on" : "off"}
              onValueChange={(v) => setSchedule((s) => ({ ...s, enabled: v === "on" }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="on">On</SelectItem>
                <SelectItem value="off">Off</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Cron (UTC)</Label>
            <Input value={schedule.cron} onChange={(e) => setSchedule((s) => ({ ...s, cron: e.target.value }))} />
          </div>
          <div className="space-y-2">
            <Label>Retention (days)</Label>
            <Select value={String(schedule.retentionDays)} onValueChange={(v) => updateRetention(Number.parseInt(v))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7</SelectItem>
                <SelectItem value="15">15</SelectItem>
                <SelectItem value="30">30</SelectItem>
                <SelectItem value="60">60</SelectItem>
                <SelectItem value="90">90</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <div>
              <CardTitle>Restore</CardTitle>
              <CardDescription>Recover from a backup by ID or from a file</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="restoreId">Backup ID</Label>
              <Input
                id="restoreId"
                placeholder="e.g. bkp_240901_001"
                value={restoreId}
                onChange={(e) => setRestoreId(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={restoreFromId}>Restore</Button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input id="restoreFile" type="file" className="hidden" onChange={uploadRestoreFile} />
            <Button
              variant="outline"
              onClick={() => (document.getElementById("restoreFile") as HTMLInputElement)?.click()}
            >
              <Upload className="h-4 w-4 mr-2" />
              Restore from file
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <div>
              <CardTitle>Backup History</CardTitle>
              <CardDescription>Recent backups across databases</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Database</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Retention</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {backups.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{b.id}</TableCell>
                    <TableCell className="capitalize">{b.database}</TableCell>
                    <TableCell>{b.createdAt}</TableCell>
                    <TableCell>{b.sizeMB} MB</TableCell>
                    <TableCell>{statusBadge(b.status)}</TableCell>
                    <TableCell>{b.retentionDays} days</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
