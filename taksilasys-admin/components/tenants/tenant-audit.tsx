"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Download, Eye } from "lucide-react"
import { format } from "date-fns"

interface TenantAuditProps {
  tenantId: string
}

async function fetchAuditLogs(tenantId: string, filters: any = {}) {
  const params = new URLSearchParams(filters)
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tenants/${tenantId}/audit-logs?${params}`)
  if (!response.ok) throw new Error("Failed to fetch audit logs")
  return response.json()
}

export function TenantAudit({ tenantId }: TenantAuditProps) {
  const [filters, setFilters] = useState({
    actor: "",
    action: "all", // Updated default value to be a non-empty string
  })

  const { data: auditLogs, isLoading } = useQuery({
    queryKey: ["audit-logs", tenantId, filters],
    queryFn: () => fetchAuditLogs(tenantId, filters),
  })

  const actionColors = {
    "user.created": "bg-green-100 text-green-800",
    "user.updated": "bg-blue-100 text-blue-800",
    "user.deleted": "bg-red-100 text-red-800",
    "role.updated": "bg-purple-100 text-purple-800",
    "settings.updated": "bg-orange-100 text-orange-800",
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Audit Logs
            </CardTitle>
            <CardDescription>Track all activities and changes for this tenant</CardDescription>
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search by actor email..."
              value={filters.actor}
              onChange={(e) => setFilters({ ...filters, actor: e.target.value })}
              className="max-w-sm"
            />
          </div>
          <Select value={filters.action} onValueChange={(value) => setFilters({ ...filters, action: value })}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Actions</SelectItem> {/* Updated value prop */}
              <SelectItem value="user.created">User Created</SelectItem>
              <SelectItem value="user.updated">User Updated</SelectItem>
              <SelectItem value="user.deleted">User Deleted</SelectItem>
              <SelectItem value="role.updated">Role Updated</SelectItem>
              <SelectItem value="settings.updated">Settings Updated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Actor</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Resource</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {auditLogs?.map((log: any) => (
              <TableRow key={log.id}>
                <TableCell>
                  <div className="font-medium">{log.actorEmail}</div>
                  <div className="text-sm text-muted-foreground font-mono">{log.actorId}</div>
                </TableCell>
                <TableCell>
                  <Badge
                    className={actionColors[log.action as keyof typeof actionColors] || "bg-gray-100 text-gray-800"}
                  >
                    {log.action}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="font-medium">{log.resource}</div>
                  <div className="text-sm text-muted-foreground font-mono">{log.resourceId}</div>
                </TableCell>
                <TableCell>{format(new Date(log.createdAt), "MMM dd, yyyy HH:mm")}</TableCell>
                <TableCell className="font-mono text-sm">{log.ipAddress}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
