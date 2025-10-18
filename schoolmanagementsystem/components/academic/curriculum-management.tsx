"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Plus, Edit, Eye, Target, Clock, Users, FileText } from "lucide-react";

interface CurriculumUnit {
  id: string;
  title: string;
  subject: string;
  grade: string;
  duration: string;
  objectives: string[];
  status: "planned" | "active" | "completed";
  progress: number;
  resources: string[];
}

const mockCurriculumUnits: CurriculumUnit[] = [
  {
    id: "1",
    title: "Quadratic Equations",
    subject: "Mathematics",
    grade: "Grade 10",
    duration: "3 weeks",
    objectives: [
      "Solve quadratic equations using factoring",
      "Apply quadratic formula",
      "Graph quadratic functions"
    ],
    status: "active",
    progress: 65,
    resources: ["Textbook Ch. 5", "Online Practice", "Video Tutorials"]
  },
  {
    id: "2",
    title: "Photosynthesis",
    subject: "Biology",
    grade: "Grade 9",
    duration: "2 weeks",
    objectives: [
      "Understand photosynthesis process",
      "Identify chloroplast structure",
      "Explain light and dark reactions"
    ],
    status: "completed",
    progress: 100,
    resources: ["Lab Manual", "Microscope Activities", "Plant Specimens"]
  },
  {
    id: "3",
    title: "Shakespeare's Hamlet",
    subject: "English",
    grade: "Grade 12",
    duration: "4 weeks",
    objectives: [
      "Analyze character development",
      "Understand themes and motifs",
      "Write critical essays"
    ],
    status: "planned",
    progress: 0,
    resources: ["Hamlet Text", "Critical Essays", "Film Adaptations"]
  }
];

export function CurriculumManagement() {
  const [units, setUnits] = useState<CurriculumUnit[]>(mockCurriculumUnits);
  const [selectedUnit, setSelectedUnit] = useState<CurriculumUnit | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Partial<CurriculumUnit>>({});

  const handleUnitEdit = (unit: CurriculumUnit) => {
    setSelectedUnit(unit);
    setEditingUnit(unit);
    setIsDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-green-100 text-green-800";
      case "planned": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 60) return "bg-blue-500";
    if (progress >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <div>
              <CardTitle>Curriculum Units</CardTitle>
              <CardDescription>Manage curriculum units and learning objectives</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Import Curriculum
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Unit
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Unit Title</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {units.map((unit) => (
                  <TableRow key={unit.id}>
                    <TableCell className="font-medium">{unit.title}</TableCell>
                    <TableCell>{unit.subject}</TableCell>
                    <TableCell>{unit.grade}</TableCell>
                    <TableCell>{unit.duration}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Progress value={unit.progress} className="w-16" />
                        <span className="text-sm">{unit.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(unit.status)}>
                        {unit.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnitEdit(unit)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Learning Objectives Overview */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Learning Objectives</CardTitle>
            <CardDescription>Track curriculum objectives and outcomes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { objective: "Mathematical Problem Solving", subjects: 3, completion: 78 },
                { objective: "Scientific Method", subjects: 4, completion: 85 },
                { objective: "Critical Thinking", subjects: 6, completion: 72 },
                { objective: "Communication Skills", subjects: 2, completion: 91 },
              ].map((obj) => (
                <div key={obj.objective} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{obj.objective}</p>
                    <p className="text-sm text-muted-foreground">{obj.subjects} subjects</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{obj.completion}%</p>
                    <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className={`h-2 rounded-full ${getProgressColor(obj.completion)}`}
                        style={{ width: `${obj.completion}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assessment Alignment</CardTitle>
            <CardDescription>Curriculum-assessment alignment tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { assessment: "Unit Tests", aligned: 24, total: 28, percentage: 86 },
                { assessment: "Quizzes", aligned: 18, total: 20, percentage: 90 },
                { assessment: "Projects", aligned: 12, total: 15, percentage: 80 },
                { assessment: "Lab Reports", aligned: 8, total: 10, percentage: 80 },
              ].map((assess) => (
                <div key={assess.assessment} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{assess.assessment}</p>
                    <p className="text-sm text-muted-foreground">{assess.aligned}/{assess.total} aligned</p>
                  </div>
                  <Badge className={assess.percentage >= 85 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                    {assess.percentage}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Unit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Curriculum Unit</DialogTitle>
            <DialogDescription>
              Update curriculum unit details and objectives
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                value={editingUnit.title || ""}
                onChange={(e) => setEditingUnit({ ...editingUnit, title: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subject" className="text-right">
                Subject
              </Label>
              <Select
                value={editingUnit.subject || ""}
                onValueChange={(value) => setEditingUnit({ ...editingUnit, subject: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="History">History</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="objectives" className="text-right">
                Objectives
              </Label>
              <Textarea
                id="objectives"
                value={editingUnit.objectives?.join("\n") || ""}
                onChange={(e) => setEditingUnit({ 
                  ...editingUnit, 
                  objectives: e.target.value.split("\n").filter(obj => obj.trim()) 
                })}
                className="col-span-3"
                placeholder="Enter learning objectives (one per line)"
                rows={4}
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsDialogOpen(false)}>
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
