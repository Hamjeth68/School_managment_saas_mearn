"use client"

import type React from "react"

import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import type { Tenant } from "@/lib/types"
import { AlertTriangle, ExternalLink } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface ImpersonateDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  tenant?: Tenant
}

export function ImpersonateDialog({ open, onOpenChange, tenant }: ImpersonateDialogProps) {
  const [reason, setReason] = useState("")
  const { toast } = useToast()

  const impersonateMutation = useMutation({
    mutationFn: async ({ tenantId, reason }: { tenantId: string; reason: string }) => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tenants/${tenantId}/impersonate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      })
      if (!response.ok) throw new Error("Failed to generate impersonation token")
      return response.json()
    },
    onSuccess: (data) => {
      toast({
        title: "Impersonation token generated",
        description: "Opening tenant portal in new tab...",
      })
      // Open tenant portal in new tab
      window.open(data.tenantUrl, "_blank")
      onOpenChange(false)
      setReason("")
    },
    onError: () => {
      toast({
        title: "Failed to impersonate tenant",
        variant: "destructive",
      })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!tenant || !reason.trim()) return

    impersonateMutation.mutate({
      tenantId: tenant.id,
      reason: reason.trim(),
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Impersonate Tenant</DialogTitle>
          <DialogDescription>
            You are about to impersonate <strong>{tenant?.name}</strong>. This action will be logged for security
            purposes.
          </DialogDescription>
        </DialogHeader>

        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Impersonation grants full access to the tenant's data and settings. Use this feature responsibly and only
            for legitimate support purposes.
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="reason">Reason for impersonation *</Label>
            <Textarea
              id="reason"
              placeholder="Please provide a detailed reason for impersonating this tenant..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              required
              minLength={10}
            />
            <p className="text-xs text-muted-foreground">Minimum 10 characters required</p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!reason.trim() || reason.length < 10 || impersonateMutation.isPending}>
              {impersonateMutation.isPending ? "Generating..." : "Impersonate"}
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
