"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Filter, SortAsc, Calendar, X, Plus, Hash, Type, CalendarIcon } from "lucide-react"

const datasetFields = {
  attendance: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "class", name: "Class", type: "text" },
    { id: "date", name: "Date", type: "date" },
    { id: "status", name: "Status", type: "text" },
    { id: "check_in_time", name: "Check-in Time", type: "time" },
  ],
  fees: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "fee_type", name: "Fee Type", type: "text" },
    { id: "amount", name: "Amount", type: "number" },
    { id: "due_date", name: "Due Date", type: "date" },
    { id: "payment_status", name: "Payment Status", type: "text" },
    { id: "payment_date", name: "Payment Date", type: "date" },
  ],
  exams: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "exam_name", name: "Exam Name", type: "text" },
    { id: "subject", name: "Subject", type: "text" },
    { id: "marks_obtained", name: "Marks Obtained", type: "number" },
    { id: "total_marks", name: "Total Marks", type: "number" },
    { id: "grade", name: "Grade", type: "text" },
    { id: "exam_date", name: "Exam Date", type: "date" },
  ],
  assignments: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "assignment_title", name: "Assignment Title", type: "text" },
    { id: "subject", name: "Subject", type: "text" },
    { id: "submission_date", name: "Submission Date", type: "date" },
    { id: "due_date", name: "Due Date", type: "date" },
    { id: "grade", name: "Grade", type: "text" },
    { id: "status", name: "Status", type: "text" },
  ],
  library: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "book_title", name: "Book Title", type: "text" },
    { id: "author", name: "Author", type: "text" },
    { id: "issue_date", name: "Issue Date", type: "date" },
    { id: "return_date", name: "Return Date", type: "date" },
    { id: "status", name: "Status", type: "text" },
  ],
  transport: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "route_name", name: "Route Name", type: "text" },
    { id: "bus_number", name: "Bus Number", type: "text" },
    { id: "pickup_time", name: "Pickup Time", type: "time" },
    { id: "drop_time", name: "Drop Time", type: "time" },
    { id: "status", name: "Status", type: "text" },
  ],
  hostel: [
    { id: "student_name", name: "Student Name", type: "text" },
    { id: "room_number", name: "Room Number", type: "text" },
    { id: "block", name: "Block", type: "text" },
    { id: "check_in_date", name: "Check-in Date", type: "date" },
    { id: "fee_status", name: "Fee Status", type: "text" },
  ],
  users: [
    { id: "name", name: "Name", type: "text" },
    { id: "role", name: "Role", type: "text" },
    { id: "email", name: "Email", type: "text" },
    { id: "phone", name: "Phone", type: "text" },
    { id: "join_date", name: "Join Date", type: "date" },
    { id: "status", name: "Status", type: "text" },
  ],
}

interface ReportBuilderProps {
  dataset: string
  selectedFields: string[]
  onFieldsChange: (fields: string[]) => void
  filters: any[]
  onFiltersChange: (filters: any[]) => void
  groupBy: string
  onGroupByChange: (groupBy: string) => void
  sortBy: string
  onSortByChange: (sortBy: string) => void
  sortOrder: string
  onSortOrderChange: (sortOrder: string) => void
  topN: string
  onTopNChange: (topN: string) => void
  dateRange: { from: string; to: string }
  onDateRangeChange: (dateRange: { from: string; to: string }) => void
}

export function ReportBuilder({
  dataset,
  selectedFields,
  onFieldsChange,
  filters,
  onFiltersChange,
  groupBy,
  onGroupByChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  topN,
  onTopNChange,
  dateRange,
  onDateRangeChange,
}: ReportBuilderProps) {
  const fields = datasetFields[dataset as keyof typeof datasetFields] || []

  const handleFieldToggle = (fieldId: string) => {
    if (selectedFields.includes(fieldId)) {
      onFieldsChange(selectedFields.filter((f) => f !== fieldId))
    } else {
      onFieldsChange([...selectedFields, fieldId])
    }
  }

  const addFilter = () => {
    onFiltersChange([...filters, { field: "student_name", operator: "equals", value: "" }])
  }

  const updateFilter = (index: number, key: string, value: string) => {
    const newFilters = [...filters]
    newFilters[index] = { ...newFilters[index], [key]: value }
    onFiltersChange(newFilters)
  }

  const removeFilter = (index: number) => {
    onFiltersChange(filters.filter((_, i) => i !== index))
  }

  const getFieldIcon = (type: string) => {
    switch (type) {
      case "number":
        return <Hash className="h-3 w-3" />
      case "date":
      case "time":
        return <CalendarIcon className="h-3 w-3" />
      default:
        return <Type className="h-3 w-3" />
    }
  }

  return (
    <div className="space-y-4">
      {/* Field Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Fields</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {fields.map((field) => (
            <div key={field.id} className="flex items-center space-x-2">
              <Checkbox
                id={field.id}
                checked={selectedFields.includes(field.id)}
                onCheckedChange={() => handleFieldToggle(field.id)}
              />
              <label htmlFor={field.id} className="flex items-center gap-2 text-sm cursor-pointer">
                {getFieldIcon(field.type)}
                {field.name}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </span>
            <Button size="sm" variant="outline" onClick={addFilter}>
              <Plus className="h-3 w-3" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {filters.map((filter, index) => (
            <div key={index} className="flex items-center gap-2">
              <Select value={filter.field} onValueChange={(value) => updateFilter(index, "field", value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Field" />
                </SelectTrigger>
                <SelectContent>
                  {fields.map((field) => (
                    <SelectItem key={field.id} value={field.id}>
                      {field.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filter.operator} onValueChange={(value) => updateFilter(index, "operator", value)}>
                <SelectTrigger className="w-24">
                  <SelectValue placeholder="Op" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equals">Equals</SelectItem>
                  <SelectItem value="contains">Contains</SelectItem>
                  <SelectItem value="greater">Greater</SelectItem>
                  <SelectItem value="less">Less</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Value"
                value={filter.value}
                onChange={(e) => updateFilter(index, "value", e.target.value)}
                className="flex-1"
              />
              <Button size="sm" variant="outline" onClick={() => removeFilter(index)}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
          {filters.length === 0 && <p className="text-sm text-muted-foreground">No filters applied</p>}
        </CardContent>
      </Card>

      {/* Group By */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Group By</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={groupBy} onValueChange={onGroupByChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select field to group by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No grouping</SelectItem>
              {fields.map((field) => (
                <SelectItem key={field.id} value={field.id}>
                  {field.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Sort */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <SortAsc className="h-4 w-4" />
            Sort
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Select value={sortBy} onValueChange={onSortByChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by field" />
            </SelectTrigger>
            <SelectContent>
              {fields.map((field) => (
                <SelectItem key={field.id} value={field.id}>
                  {field.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortOrder} onValueChange={onSortOrderChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asc">Ascending</SelectItem>
              <SelectItem value="desc">Descending</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Top N */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Limit Results</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            type="number"
            placeholder="Top N results (optional)"
            value={topN}
            onChange={(e) => onTopNChange(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Date Range */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4" />
            Date Range
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div>
            <Label htmlFor="from-date" className="text-xs">
              From
            </Label>
            <Input
              id="from-date"
              type="date"
              value={dateRange.from}
              onChange={(e) => onDateRangeChange({ ...dateRange, from: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="to-date" className="text-xs">
              To
            </Label>
            <Input
              id="to-date"
              type="date"
              value={dateRange.to}
              onChange={(e) => onDateRangeChange({ ...dateRange, to: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
