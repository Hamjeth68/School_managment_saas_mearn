"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn, formatCurrency, formatNumber, formatPercentage } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

export function KPICard({ 
  title, 
  value, 
  format,
  icon: Icon, 
  change, 
  description, 
  loading = false, 
  className 
}: {
  title: string
  value: string | number
  format?: "currency" | "number" | "percentage"
  icon?: React.ComponentType<{ className?: string }>
  change?: { value: number; type: "increase" | "decrease"; period?: string }
  description?: string
  loading?: boolean
  className?: string
}) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            <Skeleton className="h-4 w-24" />
          </CardTitle>
          <Skeleton className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-32 mb-2" />
          <Skeleton className="h-3 w-20" />
        </CardContent>
      </Card>
    )
  }

  const formatValue = (val: string | number, formatType?: string) => {
    if (typeof val === "number") {
      if (formatType === "currency") {
        return formatCurrency(val)
      }
      if (formatType === "percentage") {
        return formatPercentage(val)
      }
      return formatNumber(val)
    }
    return val
  }

  const isPositiveChange = change?.type === "increase"
  const isNegativeChange = change?.type === "decrease"

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatValue(value, format)}</div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
        {change && (
          <div className="flex items-center text-xs text-muted-foreground mt-1">
            {isPositiveChange && <TrendingUp className="mr-1 h-3 w-3 text-green-600" />}
            {isNegativeChange && <TrendingDown className="mr-1 h-3 w-3 text-red-600" />}
            <span className={cn(isPositiveChange && "text-green-600", isNegativeChange && "text-red-600")}>
              {isPositiveChange && "+"}
              {formatPercentage(change.value)}
            </span>
            {change.period && <span className="ml-1">{change.period}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
