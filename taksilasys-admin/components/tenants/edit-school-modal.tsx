"use client"

import React, { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Loader2 } from 'lucide-react'
import type { School } from "@/lib/backend-api"

interface EditSchoolModalProps {
  school: School | null
  isOpen: boolean
  onClose: () => void
  onSave: (schoolId: string, updates: Partial<School>) => Promise<void>
  loading: boolean
}

export const EditSchoolModal: React.FC<EditSchoolModalProps> = ({
  school,
  isOpen,
  onClose,
  onSave,
  loading
}) => {
  const [formData, setFormData] = useState<Partial<School>>({})
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (school) {
      setFormData({
        displayName: school.displayName,
        contactInfo: {
          email: school.contactInfo.email,
          phone: school.contactInfo.phone || '',
          address: school.contactInfo.address || ''
        },
        domain: school.domain || '',
        subscription: {
          plan: school.subscription.plan,
          status: school.subscription.status,
          startDate: school.subscription.startDate,
          endDate: school.subscription.endDate,
          maxStudents: school.subscription.maxStudents,
          maxTeachers: school.subscription.maxTeachers
        },
        isActive: school.isActive,
        settings: {
          timezone: school.settings?.timezone || 'UTC',
          currency: school.settings?.currency || 'USD',
          language: school.settings?.language || 'en'
        }
      })
      setValidationErrors({})
    }
  }, [school])

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    if (!formData.displayName?.trim()) {
      errors.displayName = 'Display name is required'
    }

    if (!formData.contactInfo?.email?.trim()) {
      errors.contactEmail = 'Contact email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactInfo.email)) {
      errors.contactEmail = 'Please enter a valid email address'
    }

    if (formData.domain && !/^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.([a-zA-Z]{2,}|[a-zA-Z]{2,}\.[a-zA-Z]{2,})$/.test(formData.domain)) {
      errors.domain = 'Please enter a valid domain (e.g., school.edu)'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!school || !validateForm()) return

    await onSave(school.id, formData)
  }

  const handleClose = () => {
    setValidationErrors({})
    onClose()
  }

  if (!school) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit School</DialogTitle>
          <DialogDescription>
            Update school information and settings for {school.displayName}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Basic Information</h3>
            
            <div>
              <Label htmlFor="displayName">Display Name *</Label>
              <Input
                id="displayName"
                value={formData.displayName || ''}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, displayName: e.target.value }))
                  if (validationErrors.displayName) {
                    setValidationErrors(prev => ({ ...prev, displayName: '' }))
                  }
                }}
                className={validationErrors.displayName ? 'border-red-500' : ''}
              />
              {validationErrors.displayName && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.displayName}</p>
              )}
            </div>

            <div>
              <Label htmlFor="domain">Domain</Label>
              <Input
                id="domain"
                placeholder="e.g., myschool.edu"
                value={formData.domain || ''}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, domain: e.target.value }))
                  if (validationErrors.domain) {
                    setValidationErrors(prev => ({ ...prev, domain: '' }))
                  }
                }}
                className={validationErrors.domain ? 'border-red-500' : ''}
              />
              {validationErrors.domain && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.domain}</p>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
              />
              <Label htmlFor="isActive">School is active</Label>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Contact Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactEmail">Email *</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactInfo?.email || ''}
                  onChange={(e) => {
                    setFormData(prev => ({
                      ...prev,
                      contactInfo: { ...prev.contactInfo, email: e.target.value }
                    }))
                    if (validationErrors.contactEmail) {
                      setValidationErrors(prev => ({ ...prev, contactEmail: '' }))
                    }
                  }}
                  className={validationErrors.contactEmail ? 'border-red-500' : ''}
                />
                {validationErrors.contactEmail && (
                  <p className="text-sm text-red-500 mt-1">{validationErrors.contactEmail}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="contactPhone">Phone</Label>
                <Input
                  id="contactPhone"
                  value={formData.contactInfo?.phone || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, phone: e.target.value }
                  }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contactAddress">Address</Label>
              <Textarea
                id="contactAddress"
                rows={2}
                value={formData.contactInfo?.address || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  contactInfo: { ...prev.contactInfo, address: e.target.value }
                }))}
              />
            </div>
          </div>

          <Separator />

          {/* Subscription Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Subscription Settings</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="subscriptionPlan">Plan</Label>
                <Select
                  value={formData.subscription?.plan}
                  onValueChange={(value) => setFormData(prev => ({
                    ...prev,
                    subscription: { ...prev.subscription, plan: value as any }
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic Plan</SelectItem>
                    <SelectItem value="standard">Standard Plan</SelectItem>
                    <SelectItem value="premium">Premium Plan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="subscriptionStatus">Status</Label>
                <Select
                  value={formData.subscription?.status}
                  onValueChange={(value) => setFormData(prev => ({
                    ...prev,
                    subscription: { ...prev.subscription, status: value as any }
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="trial">Trial</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="maxStudents">Max Students</Label>
                <Input
                  id="maxStudents"
                  type="number"
                  min="0"
                  value={formData.subscription?.maxStudents || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    subscription: { ...prev.subscription, maxStudents: Number(e.target.value) }
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="maxTeachers">Max Teachers</Label>
                <Input
                  id="maxTeachers"
                  type="number"
                  min="0"
                  value={formData.subscription?.maxTeachers || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    subscription: { ...prev.subscription, maxTeachers: Number(e.target.value) }
                  }))}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* System Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">System Settings</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Select
                  value={formData.settings?.timezone}
                  onValueChange={(value) => setFormData(prev => ({
                    ...prev,
                    settings: { ...prev.settings, timezone: value }
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UTC">UTC</SelectItem>
                    <SelectItem value="America/New_York">Eastern Time</SelectItem>
                    <SelectItem value="America/Chicago">Central Time</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                    <SelectItem value="Europe/London">London</SelectItem>
                    <SelectItem value="Europe/Paris">Paris</SelectItem>
                    <SelectItem value="Asia/Tokyo">Tokyo</SelectItem>
                    <SelectItem value="Asia/Shanghai">Shanghai</SelectItem>
                    <SelectItem value="Asia/Kolkata">India</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={formData.settings?.currency}
                  onValueChange={(value) => setFormData(prev => ({
                    ...prev,
                    settings: { ...prev.settings, currency: value }
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">INR (₹)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="JPY">JPY (¥)</SelectItem>
                    <SelectItem value="INR">INR (₹)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="language">Language</Label>
                <Select
                  value={formData.settings?.language}
                  onValueChange={(value) => setFormData(prev => ({
                    ...prev,
                    settings: { ...prev.settings, language: value }
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                    <SelectItem value="zh">Chinese</SelectItem>
                    <SelectItem value="ja">Japanese</SelectItem>
                    <SelectItem value="hi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}