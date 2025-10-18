"use client"

import { useState } from "react"
import useSWR from "swr"
import { AdminLayout } from "@/components/layouts/AdminLayout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableHeader, TableHead, TableRow, TableCell, TableBody } from "@/components/ui/table"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

const fetcher = (url: string) => fetch(url, { headers: { "x-tenant-id": "demo" } }).then((r) => r.json())

export default function HREmployeesPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [department, setDepartment] = useState<string | undefined>()
  const [status, setStatus] = useState<string | undefined>()
  const qs = new URLSearchParams({ page: String(page), limit: "10" })
  if (search) qs.set("search", search)
  if (department) qs.set("department", department)
  if (status) qs.set("status", status)

  const { data, isLoading, mutate } = useSWR(`/api/hr/employees?${qs.toString()}`, fetcher, {
    revalidateOnFocus: false,
  })

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    employmentType: "full-time",
    joinDate: "",
    salary: 0,
  })

  const onCreate = async () => {
    await fetch("/api/hr/employees", {
      method: "POST",
      headers: { "content-type": "application/json", "x-tenant-id": "demo" },
      body: JSON.stringify(form),
    })
    setOpen(false)
    setForm({
      employeeId: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      department: "",
      position: "",
      employmentType: "full-time",
      joinDate: "",
      salary: 0,
    })
    mutate()
  }

  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
            <p className="text-muted-foreground">Manage non-teaching staff records</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Employee</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Employee</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
                <div className="space-y-1">
                  <Label>Employee ID</Label>
                  <Input
                    value={form.employeeId}
                    onChange={(e) => setForm((f) => ({ ...f, employeeId: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Email</Label>
                  <Input value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                </div>
                <div className="space-y-1">
                  <Label>First Name</Label>
                  <Input
                    value={form.firstName}
                    onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Last Name</Label>
                  <Input value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} />
                </div>
                <div className="space-y-1">
                  <Label>Phone</Label>
                  <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                </div>
                <div className="space-y-1">
                  <Label>Department</Label>
                  <Input
                    value={form.department}
                    onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Position</Label>
                  <Input value={form.position} onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))} />
                </div>
                <div className="space-y-1">
                  <Label>Employment Type</Label>
                  <Select
                    value={form.employmentType}
                    onValueChange={(v) => setForm((f) => ({ ...f, employmentType: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full Time</SelectItem>
                      <SelectItem value="part-time">Part Time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="temporary">Temporary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Join Date</Label>
                  <Input
                    type="date"
                    value={form.joinDate}
                    onChange={(e) => setForm((f) => ({ ...f, joinDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Annual Salary</Label>
                  <Input
                    type="number"
                    value={form.salary}
                    onChange={(e) => setForm((f) => ({ ...f, salary: Number(e.target.value) }))}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={onCreate}>Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Employee Directory</CardTitle>
            <CardDescription>Search and filter employees</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-4">
              <Input placeholder="Search name, email, ID" value={search} onChange={(e) => setSearch(e.target.value)} />
              <Input
                placeholder="Department"
                value={department || ""}
                onChange={(e) => setDepartment(e.target.value)}
              />
              <Select value={status} onValueChange={(v) => setStatus(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={() => setPage(1)}>Apply</Button>
            </div>

            <div className="border rounded-md overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading && (
                    <TableRow>
                      <TableCell colSpan={5}>Loading…</TableCell>
                    </TableRow>
                  )}
                  {!isLoading &&
                    (data?.employees ?? []).map((e: any) => (
                      <TableRow key={e._id}>
                        <TableCell className="font-mono text-xs">{e.employeeId}</TableCell>
                        <TableCell>
                          {e.firstName} {e.lastName}
                        </TableCell>
                        <TableCell className="capitalize">{e.department || "-"}</TableCell>
                        <TableCell>{e.position || "-"}</TableCell>
                        <TableCell className="capitalize">{e.status}</TableCell>
                      </TableRow>
                    ))}
                  {!isLoading && (data?.employees ?? []).length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-muted-foreground">
                        No employees
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-center justify-between">
              <Button variant="outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Prev
              </Button>
              <div className="text-sm text-muted-foreground">Page {page}</div>
              <Button variant="outline" onClick={() => setPage((p) => p + 1)}>
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
