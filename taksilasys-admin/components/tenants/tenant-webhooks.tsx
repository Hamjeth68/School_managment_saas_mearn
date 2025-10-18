"use client"

import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Webhook, CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react"
import { format } from "date-fns"

interface TenantWebhooksProps {
  tenantId: string
}

async function fetchWebhookDeliveries(tenantId: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tenants/${tenantId}/webhook-deliveries`)
  if (!response.ok) throw new Error("Failed to fetch webhook deliveries")
  return response.json()
}

export function TenantWebhooks({ tenantId }: TenantWebhooksProps) {
  const { data: deliveries, isLoading } = useQuery({
    queryKey: ["webhook-deliveries", tenantId],
    queryFn: () => fetchWebhookDeliveries(tenantId),
  })

  const statusIcons = {
    success: <CheckCircle className="h-4 w-4 text-green-500" />,
    failed: <XCircle className="h-4 w-4 text-red-500" />,
    pending: <Clock className="h-4 w-4 text-yellow-500" />,
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Webhook className="h-5 w-5" />
                Webhook Endpoints
              </CardTitle>
              <CardDescription>Configure webhook endpoints for this tenant</CardDescription>
            </div>
            <Button>Add Endpoint</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <div className="font-medium">https://api.dpsdelhi.edu.in/webhooks</div>
                <div className="text-sm text-muted-foreground">
                  Events: user.created, user.updated, subscription.updated
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800">Active</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Deliveries</CardTitle>
          <CardDescription>Latest webhook delivery attempts and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Attempts</TableHead>
                <TableHead>Last Attempt</TableHead>
                <TableHead>Response</TableHead>
                <TableHead className="w-[70px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveries?.map((delivery: any) => (
                <TableRow key={delivery.id}>
                  <TableCell>
                    <div className="font-medium">{delivery.event}</div>
                    <div className="text-sm text-muted-foreground font-mono">{delivery.id}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {statusIcons[delivery.status as keyof typeof statusIcons]}
                      <span className="capitalize">{delivery.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>{delivery.attempts}</TableCell>
                  <TableCell>{format(new Date(delivery.lastAttemptAt), "MMM dd, HH:mm")}</TableCell>
                  <TableCell>
                    {delivery.response && <Badge variant="outline">{delivery.response.status}</Badge>}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
