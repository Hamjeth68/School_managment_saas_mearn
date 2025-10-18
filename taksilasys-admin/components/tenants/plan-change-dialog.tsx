"use client"

import type React from "react"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import type { Tenant } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

interface PlanChangeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  tenant?: Tenant
}

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "₹999/month",
    features: ["Up to 500 users", "50GB storage", "Basic support"],
  },
  {
    id: "professional",
    name: "Professional",
    price: "₹2,999/month",
    features: ["Up to 2,000 users", "200GB storage", "Priority support", "Advanced analytics"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "₹9,999/month",
    features: ["Unlimited users", "500GB storage", "24/7 support", "Custom integrations", "SLA guarantee"],
  },
]

export function PlanChangeDialog({ open, onOpenChange, tenant }: PlanChangeDialogProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>("")
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const changePlanMutation = useMutation({
    mutationFn: async ({ tenantId, planId }: { tenantId: string; planId: string }) => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tenants/${tenantId}/change-plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      })
      if (!response.ok) throw new Error("Failed to change plan")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenants"] })
      toast({
        title: "Plan changed successfully",
        description: "The tenant's plan has been updated.",
      })
      onOpenChange(false)
      setSelectedPlan("")
    },
    onError: () => {
      toast({
        title: "Failed to change plan",
        variant: "destructive",
      })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!tenant || !selectedPlan) return

    changePlanMutation.mutate({
      tenantId: tenant.id,
      planId: selectedPlan,
    })
  }

  const currentPlan = plans.find((p) => p.id === tenant?.plan)
  const newPlan = plans.find((p) => p.id === selectedPlan)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Change Plan</DialogTitle>
          <DialogDescription>
            Change the subscription plan for <strong>{tenant?.name}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Current Plan</Label>
            <div className="p-3 border rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">{currentPlan?.name}</h4>
                  <p className="text-sm text-muted-foreground">{currentPlan?.price}</p>
                </div>
                <Badge variant="outline">Current</Badge>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="plan">New Plan *</Label>
              <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a plan" />
                </SelectTrigger>
                <SelectContent>
                  {plans.map((plan) => (
                    <SelectItem key={plan.id} value={plan.id} disabled={plan.id === tenant?.plan}>
                      <div className="flex items-center justify-between w-full">
                        <span>{plan.name}</span>
                        <span className="text-sm text-muted-foreground ml-2">{plan.price}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {newPlan && (
              <div className="p-3 border rounded-lg bg-muted/50">
                <h4 className="font-medium mb-2">{newPlan.name} Features</h4>
                <ul className="text-sm space-y-1">
                  {newPlan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!selectedPlan || selectedPlan === tenant?.plan || changePlanMutation.isPending}
              >
                {changePlanMutation.isPending ? "Changing..." : "Change Plan"}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
