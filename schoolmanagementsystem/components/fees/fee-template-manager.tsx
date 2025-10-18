"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  Settings, 
  DollarSign,
  Calendar,
  Users,
  BookOpen
} from "lucide-react"
import type { FeeTemplate, FeeComponent, FeeGenerationRule } from "@/types/student"

export function FeeTemplateManager() {
  const [templates, setTemplates] = useState<FeeTemplate[]>([])
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState<FeeTemplate | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<FeeTemplate | null>(null)

  // Mock data
  const mockTemplates: FeeTemplate[] = [
    {
      id: "template-001",
      name: "Class 10 Standard Fee",
      description: "Standard fee structure for Class 10 students",
      academicYear: "2024-25",
      applicableGrades: ["10"],
      applicableStreams: [],
      feeComponents: [
        {
          id: "comp-001",
          name: "Tuition Fee",
          category: "tuition",
          amount: 25000,
          isOptional: false,
          description: "Annual tuition fee",
          taxApplicable: false,
          discountEligible: true,
          lateFeeApplicable: true,
          dueDate: new Date("2024-12-31"),
          frequency: "annual"
        },
        {
          id: "comp-002",
          name: "Development Fee",
          category: "development",
          amount: 5000,
          isOptional: false,
          description: "Infrastructure development fee",
          taxApplicable: true,
          taxPercentage: 18,
          discountEligible: false,
          lateFeeApplicable: true,
          dueDate: new Date("2024-11-30"),
          frequency: "annual"
        }
      ],
      totalAmount: 30000,
      isActive: true,
      autoGenerate: true,
      generationRules: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "admin"
    }
  ]

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    academicYear: "2024-25",
    applicableGrades: [] as string[],
    applicableStreams: [] as string[],
    isActive: true,
    autoGenerate: true
  })

  const [components, setComponents] = useState<FeeComponent[]>([])
  const [newComponent, setNewComponent] = useState<Partial<FeeComponent>>({
    name: "",
    category: "tuition",
    amount: 0,
    isOptional: false,
    taxApplicable: false,
    discountEligible: true,
    lateFeeApplicable: true,
    frequency: "annual"
  })

  const handleCreateTemplate = () => {
    const template: FeeTemplate = {
      id: `template-${Date.now()}`,
      ...formData,
      feeComponents: components,
      totalAmount: components.reduce((sum, comp) => sum + comp.amount, 0),
      generationRules: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "admin"
    }
    
    setTemplates([...templates, template])
    setShowCreateDialog(false)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      academicYear: "2024-25",
      applicableGrades: [],
      applicableStreams: [],
      isActive: true,
      autoGenerate: true
    })
    setComponents([])
    setNewComponent({
      name: "",
      category: "tuition",
      amount: 0,
      isOptional: false,
      taxApplicable: false,
      discountEligible: true,
      lateFeeApplicable: true,
      frequency: "annual"
    })
  }

  const addComponent = () => {
    if (newComponent.name && newComponent.amount && newComponent.amount > 0) {
      const component: FeeComponent = {
        id: `comp-${Date.now()}`,
        name: newComponent.name,
        category: newComponent.category || "tuition",
        amount: newComponent.amount,
        isOptional: newComponent.isOptional || false,
        description: newComponent.description,
        taxApplicable: newComponent.taxApplicable || false,
        taxPercentage: newComponent.taxPercentage,
        discountEligible: newComponent.discountEligible || true,
        lateFeeApplicable: newComponent.lateFeeApplicable || true,
        dueDate: newComponent.dueDate || new Date(),
        frequency: newComponent.frequency || "annual"
      }
      
      setComponents([...components, component])
      setNewComponent({
        name: "",
        category: "tuition",
        amount: 0,
        isOptional: false,
        taxApplicable: false,
        discountEligible: true,
        lateFeeApplicable: true,
        frequency: "annual"
      })
    }
  }

  const removeComponent = (componentId: string) => {
    setComponents(components.filter(comp => comp.id !== componentId))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount)
  }

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      tuition: "bg-blue-100 text-blue-800",
      transport: "bg-green-100 text-green-800",
      hostel: "bg-purple-100 text-purple-800",
      library: "bg-orange-100 text-orange-800",
      lab: "bg-red-100 text-red-800",
      sports: "bg-yellow-100 text-yellow-800",
      exam: "bg-pink-100 text-pink-800",
      development: "bg-indigo-100 text-indigo-800",
      other: "bg-gray-100 text-gray-800"
    }
    
    return (
      <Badge className={colors[category] || colors.other}>
        {category.toUpperCase()}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fee Template Manager</h1>
          <p className="text-muted-foreground">Create and manage fee structures for automatic generation</p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Template
        </Button>
      </div>

      {/* Templates List */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Templates</CardTitle>
          <CardDescription>Manage fee structures for different grades and streams</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Template Name</TableHead>
                <TableHead>Academic Year</TableHead>
                <TableHead>Applicable Grades</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Components</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTemplates.map((template) => (
                <TableRow key={template.id}>
                  <TableCell className="font-medium">{template.name}</TableCell>
                  <TableCell>{template.academicYear}</TableCell>
                  <TableCell>{template.applicableGrades.join(", ")}</TableCell>
                  <TableCell>{formatCurrency(template.totalAmount)}</TableCell>
                  <TableCell>{template.feeComponents.length} components</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      {template.isActive ? (
                        <Badge variant="secondary">ACTIVE</Badge>
                      ) : (
                        <Badge variant="outline">INACTIVE</Badge>
                      )}
                      {template.autoGenerate && (
                        <Badge variant="default">AUTO-GEN</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => setSelectedTemplate(template)}>
                        <Settings className="mr-1 h-3 w-3" />
                        Configure
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="mr-1 h-3 w-3" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Copy className="mr-1 h-3 w-3" />
                        Clone
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Create Template Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Fee Template</DialogTitle>
            <DialogDescription>
              Set up a new fee structure template for automatic fee generation
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="basic" className="space-y-4">
            <TabsList>
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="components">Fee Components</TabsTrigger>
              <TabsTrigger value="rules">Generation Rules</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="template-name">Template Name *</Label>
                  <Input
                    id="template-name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g., Class 10 Standard Fee"
                  />
                </div>
                <div>
                  <Label htmlFor="academic-year">Academic Year *</Label>
                  <Select value={formData.academicYear} onValueChange={(value) => setFormData({...formData, academicYear: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2025-26">2025-26</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe this fee template"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Applicable Grades</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((grade) => (
                      <div key={grade} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={`grade-${grade}`}
                          checked={formData.applicableGrades.includes(grade)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({...formData, applicableGrades: [...formData.applicableGrades, grade]})
                            } else {
                              setFormData({...formData, applicableGrades: formData.applicableGrades.filter(g => g !== grade)})
                            }
                          }}
                        />
                        <Label htmlFor={`grade-${grade}`} className="text-sm">Class {grade}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Settings</Label>
                  <div className="space-y-3 mt-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="is-active">Active Template</Label>
                      <Switch
                        id="is-active"
                        checked={formData.isActive}
                        onCheckedChange={(checked) => setFormData({...formData, isActive: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-generate">Auto Generate Fees</Label>
                      <Switch
                        id="auto-generate"
                        checked={formData.autoGenerate}
                        onCheckedChange={(checked) => setFormData({...formData, autoGenerate: checked})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="components" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Fee Components</h4>
                  <p className="text-sm text-muted-foreground">
                    Total: {formatCurrency(components.reduce((sum, comp) => sum + comp.amount, 0))}
                  </p>
                </div>

                {/* Add Component Form */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Add Fee Component</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="comp-name">Component Name *</Label>
                        <Input
                          id="comp-name"
                          value={newComponent.name}
                          onChange={(e) => setNewComponent({...newComponent, name: e.target.value})}
                          placeholder="e.g., Tuition Fee"
                        />
                      </div>
                      <div>
                        <Label htmlFor="comp-category">Category *</Label>
                        <Select value={newComponent.category} onValueChange={(value) => setNewComponent({...newComponent, category: value as any})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="tuition">Tuition</SelectItem>
                            <SelectItem value="transport">Transport</SelectItem>
                            <SelectItem value="hostel">Hostel</SelectItem>
                            <SelectItem value="library">Library</SelectItem>
                            <SelectItem value="lab">Laboratory</SelectItem>
                            <SelectItem value="sports">Sports</SelectItem>
                            <SelectItem value="exam">Examination</SelectItem>
                            <SelectItem value="development">Development</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="comp-amount">Amount *</Label>
                        <Input
                          id="comp-amount"
                          type="number"
                          value={newComponent.amount}
                          onChange={(e) => setNewComponent({...newComponent, amount: parseFloat(e.target.value) || 0})}
                          placeholder="0"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="comp-due-date">Due Date</Label>
                        <Input
                          id="comp-due-date"
                          type="date"
                          value={newComponent.dueDate?.toISOString().split('T')[0]}
                          onChange={(e) => setNewComponent({...newComponent, dueDate: new Date(e.target.value)})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="comp-frequency">Frequency</Label>
                        <Select value={newComponent.frequency} onValueChange={(value) => setNewComponent({...newComponent, frequency: value as any})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="one_time">One Time</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                            <SelectItem value="semester">Semester</SelectItem>
                            <SelectItem value="annual">Annual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="comp-optional"
                          checked={newComponent.isOptional}
                          onCheckedChange={(checked) => setNewComponent({...newComponent, isOptional: checked})}
                        />
                        <Label htmlFor="comp-optional">Optional</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="comp-tax"
                          checked={newComponent.taxApplicable}
                          onCheckedChange={(checked) => setNewComponent({...newComponent, taxApplicable: checked})}
                        />
                        <Label htmlFor="comp-tax">Tax Applicable</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="comp-discount"
                          checked={newComponent.discountEligible}
                          onCheckedChange={(checked) => setNewComponent({...newComponent, discountEligible: checked})}
                        />
                        <Label htmlFor="comp-discount">Discount Eligible</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="comp-late-fee"
                          checked={newComponent.lateFeeApplicable}
                          onCheckedChange={(checked) => setNewComponent({...newComponent, lateFeeApplicable: checked})}
                        />
                        <Label htmlFor="comp-late-fee">Late Fee</Label>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button onClick={addComponent}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Component
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Components List */}
                {components.length > 0 && (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Properties</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {components.map((component) => (
                        <TableRow key={component.id}>
                          <TableCell className="font-medium">{component.name}</TableCell>
                          <TableCell>{getCategoryBadge(component.category)}</TableCell>
                          <TableCell>{formatCurrency(component.amount)}</TableCell>
                          <TableCell>{component.dueDate.toLocaleDateString()}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              {component.isOptional && <Badge variant="outline" className="text-xs">OPT</Badge>}
                              {component.taxApplicable && <Badge variant="outline" className="text-xs">TAX</Badge>}
                              {component.discountEligible && <Badge variant="outline" className="text-xs">DISC</Badge>}
                              {component.lateFeeApplicable && <Badge variant="outline" className="text-xs">LATE</Badge>}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeComponent(component.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </TabsContent>

            <TabsContent value="rules" className="space-y-4">
              <div className="text-center py-8">
                <p className="text-muted-foreground">Generation rules configuration will be implemented here</p>
                <p className="text-sm text-muted-foreground mt-2">
                  This will allow setting conditions for automatic discounts, additional fees, etc.
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateTemplate} disabled={!formData.name || components.length === 0}>
              Create Template
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
