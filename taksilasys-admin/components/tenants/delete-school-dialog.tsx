"use client"

import React, { useState } from 'react'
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
import { Checkbox } from "@/components/ui/checkbox"
import { AlertTriangle, Loader2 } from 'lucide-react'
import type { School } from "@/lib/backend-api"

interface DeleteSchoolDialogProps {
  school: School | null
  isOpen: boolean
  onClose: () => void
  onConfirm: (schoolId: string) => Promise<void>
  loading: boolean
}

export const DeleteSchoolDialog: React.FC<DeleteSchoolDialogProps> = ({
  school,
  isOpen,
  onClose,
  onConfirm,
  loading
}) => {
  const [confirmText, setConfirmText] = useState('')
  const [acknowledgeWarnings, setAcknowledgeWarnings] = useState({
    dataLoss: false,
    userAccess: false,
    irreversible: false
  })

  const expectedText = school?.name || ''
  const isConfirmValid = confirmText === expectedText && 
    Object.values(acknowledgeWarnings).every(Boolean)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!school || !isConfirmValid || loading) return
    
    await onConfirm(school.id)
  }

  const handleClose = () => {
    if (loading) return
    setConfirmText('')
    setAcknowledgeWarnings({
      dataLoss: false,
      userAccess: false,
      irreversible: false
    })
    onClose()
  }

  if (!school) return null

  return (
    <Dialog open={isOpen} onOpenChange={loading ? undefined : handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Delete School
          </DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete the school and all associated data.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* School Info */}
          <div className="bg-red-50 p-4 rounded-md border border-red-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800">
                  You are about to delete:
                </h4>
                <p className="text-red-700 mt-1">
                  <strong>{school.displayName}</strong> ({school.name})
                </p>
                <p className="text-sm text-red-600 mt-1">
                  Tenant ID: {school.tenantId}
                </p>
                {school.stats && (
                  <p className="text-sm text-red-600">
                    {school.stats.totalUsers} users will lose access
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Warning Acknowledgments */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">
              Please acknowledge the following:
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Checkbox
                  id="dataLoss"
                  checked={acknowledgeWarnings.dataLoss}
                  onCheckedChange={(checked) => 
                    setAcknowledgeWarnings(prev => ({ ...prev, dataLoss: !!checked }))
                  }
                  disabled={loading}
                />
                <Label htmlFor="dataLoss" className="text-sm leading-5">
                  I understand that all school data, including student records, teacher information, 
                  and academic data will be permanently deleted.
                </Label>
              </div>

              <div className="flex items-start gap-2">
                <Checkbox
                  id="userAccess"
                  checked={acknowledgeWarnings.userAccess}
                  onCheckedChange={(checked) => 
                    setAcknowledgeWarnings(prev => ({ ...prev, userAccess: !!checked }))
                  }
                  disabled={loading}
                />
                <Label htmlFor="userAccess" className="text-sm leading-5">
                  I understand that all users (admins, teachers, students, parents) will immediately 
                  lose access to their accounts and data.
                </Label>
              </div>

              <div className="flex items-start gap-2">
                <Checkbox
                  id="irreversible"
                  checked={acknowledgeWarnings.irreversible}
                  onCheckedChange={(checked) => 
                    setAcknowledgeWarnings(prev => ({ ...prev, irreversible: !!checked }))
                  }
                  disabled={loading}
                />
                <Label htmlFor="irreversible" className="text-sm leading-5">
                  I understand that this action is irreversible and no backup will be available 
                  after deletion.
                </Label>
              </div>
            </div>
          </div>

          {/* Confirmation Input */}
          <div className="space-y-2">
            <Label htmlFor="confirmInput">
              Type <code className="bg-gray-100 px-1 rounded font-mono text-sm">{expectedText}</code> to confirm:
            </Label>
            <Input
              id="confirmInput"
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder={`Enter "${expectedText}" here`}
              disabled={loading}
              className={confirmText && confirmText !== expectedText ? 'border-red-300' : ''}
            />
            {confirmText && confirmText !== expectedText && (
              <p className="text-sm text-red-600">
                Text doesn't match. Please enter "{expectedText}" exactly.
              </p>
            )}
          </div>

          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={!isConfirmValid || loading}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Deleting...' : 'Delete School'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}