"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const mockData = {
  attendance: [
    { name: "Grade 10-A", present: 28, absent: 4, late: 2 },
    { name: "Grade 10-B", present: 30, absent: 2, late: 2 },
    { name: "Grade 9-A", present: 26, absent: 6, late: 2 },
    { name: "Grade 9-B", present: 29, absent: 3, late: 2 },
  ],
  fees: [
    { name: "Tuition", collected: 85000, pending: 15000 },
    { name: "Transport", collected: 12000, pending: 3000 },
    { name: "Library", collected: 5000, pending: 1000 },
    { name: "Sports", collected: 8000, pending: 2000 },
  ],
  exams: [
    { name: "Mathematics", average: 78, highest: 95, lowest: 45 },
    { name: "Science", average: 82, highest: 98, lowest: 52 },
    { name: "English", average: 75, highest: 92, lowest: 48 },
    { name: "History", average: 80, highest: 94, lowest: 55 },
  ],
}

const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"]

interface ReportPreviewProps {
  dataset: string
  fields: string[]
  filters: any[]
  groupBy: string
  sortBy: string
  sortOrder: string
  topN: string
  dateRange: { from: string; to: string }
  chartType: string
  isLoading: boolean
}

export function ReportPreview({
  dataset,
  fields,
  filters,
  groupBy,
  sortBy,
  sortOrder,
  topN,
  dateRange,
  chartType,
  isLoading,
}: ReportPreviewProps) {
  const data = mockData[dataset as keyof typeof mockData] || []

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-64 w-full" />
            <div className="grid grid-cols-3 gap-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const renderChart = () => {
    if (!data.length)
      return <div className="h-64 flex items-center justify-center text-muted-foreground">No data available</div>

    switch (chartType) {
      case "line":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey={Object.keys(data[0]).find((k) => k !== "name") || "value"}
                stroke="#3b82f6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )

      case "area":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey={Object.keys(data[0]).find((k) => k !== "name") || "value"}
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        )

      case "donut":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey={Object.keys(data[0]).find((k) => k !== "name") || "value"}
                nameKey="name"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )

      case "stacked":
        const stackedKeys = Object.keys(data[0]).filter((k) => k !== "name")
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              {stackedKeys.map((key, index) => (
                <Bar key={key} dataKey={key} stackId="a" fill={colors[index % colors.length]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        )

      case "table":
        const tableKeys = Object.keys(data[0])
        return (
          <Table>
            <TableHeader>
              <TableRow>
                {tableKeys.map((key) => (
                  <TableHead key={key} className="capitalize">
                    {key.replace("_", " ")}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row, index) => (
                <TableRow key={index}>
                  {tableKeys.map((key) => (
                    <TableCell key={key}>{row[key as keyof typeof row]}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )

      default: // bar chart
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey={Object.keys(data[0]).find((k) => k !== "name") || "value"} fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        )
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="capitalize">{dataset} Report</span>
          <div className="flex gap-2">
            {fields.length > 0 && <Badge variant="secondary">{fields.length} fields</Badge>}
            {filters.length > 0 && <Badge variant="secondary">{filters.length} filters</Badge>}
            {groupBy && <Badge variant="secondary">Grouped by {groupBy}</Badge>}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Query Summary */}
          <div className="text-sm text-muted-foreground">
            <p>
              Dataset: <span className="font-medium capitalize">{dataset}</span>
            </p>
            {fields.length > 0 && (
              <p>
                Fields: <span className="font-medium">{fields.join(", ")}</span>
              </p>
            )}
            {groupBy && (
              <p>
                Grouped by: <span className="font-medium">{groupBy}</span>
              </p>
            )}
            {sortBy && (
              <p>
                Sorted by:{" "}
                <span className="font-medium">
                  {sortBy} ({sortOrder})
                </span>
              </p>
            )}
            {topN && (
              <p>
                Limit: <span className="font-medium">Top {topN} results</span>
              </p>
            )}
          </div>

          {/* Chart */}
          <div className="border rounded-lg p-4">{renderChart()}</div>

          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{data.length}</div>
                <div className="text-sm text-muted-foreground">Total Records</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{fields.length || "All"}</div>
                <div className="text-sm text-muted-foreground">Fields Selected</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{filters.length}</div>
                <div className="text-sm text-muted-foreground">Filters Applied</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
