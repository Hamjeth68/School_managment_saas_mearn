"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Save } from "lucide-react"

interface SaveReportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  reportName: string
  onReportNameChange: (name: string) => void
  reportConfig: any
}

export function SaveReportDialog({
  open,
  onOpenChange,
  reportName,
  onReportNameChange,
  reportConfig,
}: SaveReportDialogProps) {
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [isPublic, setIsPublic] = useState(false)

  const handleSave = () => {
    const savedReport = {
      id: Date.now().toString(),
      name: reportName,
      description,
      category,
      isPublic,
      config: reportConfig,
      createdAt: new Date().toISOString(),
    }

    const savedReports = JSON.parse(localStorage.getItem("savedReports") || "[]")
    savedReports.push(savedReport)
    localStorage.setItem("savedReports", JSON.stringify(savedReports))

    console.log("Report saved:", savedReport)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save Report
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="report-name">Report Name</Label>
            <Input
              id="report-name"
              value={reportName}
              onChange={(e) => onReportNameChange(e.target.value)}
              placeholder="Enter report name"
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="academic">Academic</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="administrative">Administrative</SelectItem>
                <SelectItem value="operational">Operational</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Report Configuration</Label>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Dataset: {reportConfig.dataset}</Badge>
              {reportConfig.fields?.length > 0 && <Badge variant="outline">{reportConfig.fields.length} fields</Badge>}
              {reportConfig.filters?.length > 0 && (
                <Badge variant="outline">{reportConfig.filters.length} filters</Badge>
              )}
              <Badge variant="outline">Chart: {reportConfig.chartType}</Badge>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!reportName.trim()}>
            <Save className="h-4 w-4 mr-2" />
            Save Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
