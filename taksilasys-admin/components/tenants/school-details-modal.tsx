"use client"

import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CalendarDays, Building2, Mail, Phone, MapPin, Globe, Users, Calendar, CreditCard } from 'lucide-react'
import type { School } from "@/lib/backend-api"

interface SchoolDetailsModalProps {
  school: School | null
  isOpen: boolean
  onClose: () => void
}

const statusColors = {
  active: "bg-green-100 text-green-800",
  suspended: "bg-red-100 text-red-800", 
  trial: "bg-blue-100 text-blue-800",
  inactive: "bg-gray-100 text-gray-800"
}

const planColors = {
  basic: "bg-gray-100 text-gray-800",
  standard: "bg-blue-100 text-blue-800",
  premium: "bg-purple-100 text-purple-800"
}

export const SchoolDetailsModal: React.FC<SchoolDetailsModalProps> = ({
  school,
  isOpen,
  onClose
}) => {
  if (!school) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getDaysRemaining = () => {
    if (!school.subscription.endDate) return null
    const endDate = new Date(school.subscription.endDate)
    const now = new Date()
    const diffTime = endDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const daysRemaining = getDaysRemaining()

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            {school.displayName}
          </DialogTitle>
          <DialogDescription>
            Detailed information about {school.displayName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">School Name</p>
                  <p className="text-sm">{school.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Display Name</p>
                  <p className="text-sm">{school.displayName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Tenant ID</p>
                  <p className="text-sm font-mono">{school.tenantId}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <div className="flex items-center gap-2">
                    <Badge className={statusColors[school.subscription.status]}>
                      {school.subscription.status}
                    </Badge>
                    {school.isActive && (
                      <Badge variant="outline" className="text-green-600">
                        Active
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Email</p>
                    <p className="text-sm">{school.contactInfo.email}</p>
                  </div>
                </div>
                {school.contactInfo.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Phone</p>
                      <p className="text-sm">{school.contactInfo.phone}</p>
                    </div>
                  </div>
                )}
                {school.domain && (
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Domain</p>
                      <p className="text-sm">{school.domain}</p>
                    </div>
                  </div>
                )}
                {school.contactInfo.address && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Address</p>
                      <p className="text-sm">{school.contactInfo.address}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Subscription Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Subscription Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Plan</p>
                  <Badge className={planColors[school.subscription.plan]}>
                    {school.subscription.plan.toUpperCase()}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <Badge className={statusColors[school.subscription.status]}>
                    {school.subscription.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Start Date</p>
                    <p className="text-sm">{formatDate(school.subscription.startDate)}</p>
                  </div>
                </div>
                {school.subscription.endDate && (
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">End Date</p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm">{formatDate(school.subscription.endDate)}</p>
                        {daysRemaining !== null && (
                          <Badge variant={daysRemaining < 30 ? "destructive" : "secondary"}>
                            {daysRemaining > 0 ? `${daysRemaining} days left` : 'Expired'}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Max Students</p>
                  <p className="text-sm">{school.subscription.maxStudents || 'Unlimited'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Max Teachers</p>
                  <p className="text-sm">{school.subscription.maxTeachers || 'Unlimited'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Statistics */}
          {school.stats && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">User Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-4 w-4 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold">{school.stats.admins}</p>
                    <p className="text-xs text-gray-500">Admins</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-4 w-4 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold">{school.stats.teachers}</p>
                    <p className="text-xs text-gray-500">Teachers</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-4 w-4 text-purple-500" />
                    </div>
                    <p className="text-2xl font-bold">{school.stats.students}</p>
                    <p className="text-xs text-gray-500">Students</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-4 w-4 text-orange-500" />
                    </div>
                    <p className="text-2xl font-bold">{school.stats.parents}</p>
                    <p className="text-xs text-gray-500">Parents</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* System Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">System Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Created</p>
                  <p className="text-sm">{formatDate(school.createdAt)}</p>
                </div>
                {school.updatedAt && (
                  <div>
                    <p className="text-sm font-medium text-gray-500">Last Updated</p>
                    <p className="text-sm">{formatDate(school.updatedAt)}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-500">Timezone</p>
                  <p className="text-sm">{school.settings?.timezone || 'UTC'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Language</p>
                  <p className="text-sm">{school.settings?.language || 'English'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}