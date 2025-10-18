"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, Line, LineChart, Pie, PieChart, Cell, XAxis, YAxis, ResponsiveContainer } from "recharts"

const barData = [
  { label: "Mon", value: 30 },
  { label: "Tue", value: 45 },
  { label: "Wed", value: 35 },
  { label: "Thu", value: 50 },
  { label: "Fri", value: 40 },
]

const lineData = [
  { label: "Jan", value: 65 },
  { label: "Feb", value: 72 },
  { label: "Mar", value: 68 },
  { label: "Apr", value: 80 },
  { label: "May", value: 78 },
]

const pieData = [
  { name: "A", value: 40, fill: "hsl(var(--chart-1))" },
  { name: "B", value: 30, fill: "hsl(var(--chart-2))" },
  { name: "C", value: 30, fill: "hsl(var(--chart-3))" },
]

const barConfig = {
  value: { label: "Daily", color: "hsl(var(--chart-1))" },
}

const lineConfig = {
  value: { label: "Monthly", color: "hsl(var(--chart-2))" },
}

const pieConfig = {
  A: { label: "Segment A", color: "hsl(var(--chart-1))" },
  B: { label: "Segment B", color: "hsl(var(--chart-2))" },
  C: { label: "Segment C", color: "hsl(var(--chart-3))" },
}

export function ChartsOverview() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle className="text-balance">Daily Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={barConfig} className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="label" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="hsl(var(--chart-1))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-balance">Performance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={lineConfig} className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <XAxis dataKey="label" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="xl:col-span-1 md:col-span-2">
        <CardHeader>
          <CardTitle className="text-balance">Category Split</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={pieConfig} className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={4}>
                  {pieData.map((entry, index) => (
                    <Cell key={`c-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
