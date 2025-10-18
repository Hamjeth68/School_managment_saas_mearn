"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Share, Copy, Link, Users, Globe } from "lucide-react"

interface ShareReportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  reportConfig: any
}

export function ShareReportDialog({ open, onOpenChange, reportConfig }: ShareReportDialogProps) {
  const [shareLink, setShareLink] = useState("")
  const [isPublic, setIsPublic] = useState(false)
  const [allowEdit, setAllowEdit] = useState(false)
  const [expiresIn, setExpiresIn] = useState("7")

  const generateShareLink = () => {
    const encodedConfig = btoa(JSON.stringify(reportConfig))
    const baseUrl = window.location.origin
    const tenantId = "school-123" // Mock tenant ID
    const linkId = Date.now().toString(36)

    const link = `${baseUrl}/reports/shared/${tenantId}/${linkId}?config=${encodedConfig}&public=${isPublic}&edit=${allowEdit}&expires=${expiresIn}`
    setShareLink(link)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink)
    console.log("Link copied to clipboard")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share className="h-4 w-4" />
            Share Report
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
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

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <Label htmlFor="public-access">Public Access</Label>
              </div>
              <Switch id="public-access" checked={isPublic} onCheckedChange={setIsPublic} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <Label htmlFor="allow-edit">Allow Editing</Label>
              </div>
              <Switch id="allow-edit" checked={allowEdit} onCheckedChange={setAllowEdit} />
            </div>

            <div>
              <Label htmlFor="expires">Link Expires In (days)</Label>
              <Input
                id="expires"
                type="number"
                value={expiresIn}
                onChange={(e) => setExpiresIn(e.target.value)}
                min="1"
                max="365"
              />
            </div>
          </div>

          {shareLink && (
            <div className="space-y-2">
              <Label>Share Link</Label>
              <div className="flex gap-2">
                <Input value={shareLink} readOnly className="font-mono text-xs" />
                <Button size="sm" variant="outline" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                This link is tenant-scoped and will expire in {expiresIn} days
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={generateShareLink}>
            <Link className="h-4 w-4 mr-2" />
            Generate Link
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
