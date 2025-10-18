"use client"

import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { FileText, MoreHorizontal, Download, Send, RefreshCw } from "lucide-react"
import { format } from "date-fns"

interface TenantInvoicesProps {
  tenantId: string
}

async function fetchTenantInvoices(tenantId: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tenants/${tenantId}/invoices`)
  if (!response.ok) throw new Error("Failed to fetch tenant invoices")
  return response.json()
}

export function TenantInvoices({ tenantId }: TenantInvoicesProps) {
  const { data: invoices, isLoading } = useQuery({
    queryKey: ["tenant-invoices", tenantId],
    queryFn: () => fetchTenantInvoices(tenantId),
  })

  const statusColors = {
    paid: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    failed: "bg-red-100 text-red-800",
    refunded: "bg-gray-100 text-gray-800",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Invoices
        </CardTitle>
        <CardDescription>Billing history and invoice management</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices?.map((invoice: any) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                <TableCell className="font-medium">₹{(invoice.amount / 100).toLocaleString()}</TableCell>
                <TableCell>
                  <Badge className={statusColors[invoice.status as keyof typeof statusColors]}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell>{format(new Date(invoice.createdAt), "MMM dd, yyyy")}</TableCell>
                <TableCell>{format(new Date(invoice.dueDate), "MMM dd, yyyy")}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Send className="mr-2 h-4 w-4" />
                        Resend Invoice
                      </DropdownMenuItem>
                      {invoice.status === "failed" && (
                        <DropdownMenuItem>
                          <RefreshCw className="mr-2 h-4 w-4" />
                          Retry Payment
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
