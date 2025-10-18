"use client"

import { useMemo, useState } from "react"
import useSWR from "swr"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

const fetcher = (url: string) => fetch(url, { headers: { "x-tenant-id": "demo" } }).then((r) => r.json())

export default function HRLeavesPage() {
  const [tab, setTab] = useState("pending")
  const query = useMemo(() => {
    const qs = new URLSearchParams()
    if (tab !== "all") qs.set("status", tab)
    return `/api/hr/leaves?${qs.toString()}`
  }, [tab])

  const { data, isLoading, mutate } = useSWR(query, fetcher, { revalidateOnFocus: false })

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    requesterType: "employee",
    requesterId: "",
    type: "casual",
    startDate: "",
    endDate: "",
    reason: "",
  })

  const createLeave = async () => {
    await fetch("/api/hr/leaves", {
      method: "POST",
      headers: { "content-type": "application/json", "x-tenant-id": "demo" },
      body: JSON.stringify(form),
    })
    setOpen(false)
    setForm({ requesterType: "employee", requesterId: "", type: "casual", startDate: "", endDate: "", reason: "" })
    mutate()
  }

  const updateStatus = async (id: string, status: "approved" | "rejected") => {
    await fetch(`/api/hr/leaves/${id}/status`, {
      method: "PATCH",
      headers: { "content-type": "application/json", "x-tenant-id": "demo" },
      body: JSON.stringify({ status }),
    })
    mutate()
  }

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Leave Management</h1>
            <p className="text-muted-foreground">Request, approve, and track leaves</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Request Leave</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Leave Request</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <Label>Requester Type</Label>
                  <Select
                    value={form.requesterType}
                    onValueChange={(v) => setForm((f) => ({ ...f, requesterType: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employee">Employee</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Requester ID</Label>
                  <Input
                    value={form.requesterId}
                    onChange={(e) => setForm((f) => ({ ...f, requesterId: e.target.value }))}
                    placeholder="employeeId / teacher employeeId"
                  />
                </div>
                <div className="space-y-1">
                  <Label>Type</Label>
                  <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="sick">Sick</SelectItem>
                      <SelectItem value="earned">Earned</SelectItem>
                      <SelectItem value="unpaid">Unpaid</SelectItem>
                      <SelectItem value="maternity">Maternity</SelectItem>
                      <SelectItem value="paternity">Paternity</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <Label>Reason</Label>
                  <Input value={form.reason} onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createLeave}>Submit</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs value={tab} onValueChange={setTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
          <TabsContent value={tab}>
            <Card>
              <CardHeader>
                <CardTitle>Leave Requests</CardTitle>
                <CardDescription>Filter by status via tabs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-md overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Requester</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Dates</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoading && (
                        <TableRow>
                          <TableCell colSpan={5}>Loading…</TableCell>
                        </TableRow>
                      )}
                      {!isLoading &&
                        (data?.leaves ?? []).map((lr: any) => (
                          <TableRow key={lr._id}>
                            <TableCell className="capitalize">
                              {lr.requesterType} • {lr.requesterId}
                            </TableCell>
                            <TableCell className="capitalize">{lr.type}</TableCell>
                            <TableCell>
                              {new Date(lr.startDate).toLocaleDateString()} →{" "}
                              {new Date(lr.endDate).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="capitalize">{lr.status}</TableCell>
                            <TableCell className="text-right">
                              {lr.status === "pending" ? (
                                <div className="flex gap-2 justify-end">
                                  <Button size="sm" onClick={() => updateStatus(lr._id, "approved")}>
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => updateStatus(lr._id, "rejected")}
                                  >
                                    Reject
                                  </Button>
                                </div>
                              ) : (
                                <span className="text-sm text-muted-foreground">No actions</span>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      {!isLoading && (data?.leaves ?? []).length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-muted-foreground">
                            No leave requests
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
