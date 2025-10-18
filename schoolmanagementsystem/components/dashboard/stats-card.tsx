import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { AnimatedNumber } from "@/components/ui/animated-number"

interface StatsCardProps {
  title: string
  value: string
  change: string
  icon: LucideIcon
  description?: string
  trend?: "up" | "down" | "neutral"
}

function extractNumberParts(input: string): { prefix: string; num: number | null; suffix: string; decimals: number } {
  const match = input.match(/^([^0-9\-+]*)([-+]?\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!match) return { prefix: "", num: null, suffix: "", decimals: 0 }
  const [, prefix, numeric, suffix] = match
  const decimals = numeric.split(".")[1]?.length ?? 0
  const num = Number.parseFloat(numeric.replace(/,/g, ""))
  return { prefix, num: Number.isFinite(num) ? num : null, suffix, decimals }
}

export function StatsCard({ title, value, change, icon: Icon, description, trend = "neutral" }: StatsCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3" />
      case "down":
        return <TrendingDown className="h-3 w-3" />
      default:
        return <Minus className="h-3 w-3" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">
          {(() => {
            const { prefix, num, suffix, decimals } = extractNumberParts(value)
            if (num === null) {
              // Not a numeric string (e.g., "B+"), render as-is
              return value
            }
            const formatter = (v: number) =>
              v.toLocaleString(undefined, {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              })
            return (
              <>
                {prefix}
                <AnimatedNumber value={num} duration={1.1} format={formatter} ariaLabel={`${title} ${value}`} />
                {suffix}
              </>
            )
          })()}
        </div>
        <div className="flex items-center space-x-1 mt-1">
          {getTrendIcon()}
          <span className={`text-xs font-medium ${getTrendColor()}`}>{change}</span>
          <span className="text-xs text-muted-foreground">from last month</span>
        </div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </CardContent>
    </Card>
  )
}
