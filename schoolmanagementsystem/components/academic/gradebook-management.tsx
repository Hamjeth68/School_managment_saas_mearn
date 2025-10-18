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
import { Edit, Plus, Save, Trash2, Upload, Download, Eye } from "lucide-react";

interface GradeEntry {
  id: string;
  studentId: string;
  studentName: string;
  assignment: string;
  grade: string;
  points: number;
  maxPoints: number;
  percentage: number;
  submittedAt: Date;
  gradedAt?: Date;
  feedback?: string;
}

const mockGrades: GradeEntry[] = [
  {
    id: "1",
    studentId: "s1",
    studentName: "John Doe",
    assignment: "Quiz 1 - Quadratic Equations",
    grade: "A",
    points: 95,
    maxPoints: 100,
    percentage: 95,
    submittedAt: new Date("2024-01-15"),
    gradedAt: new Date("2024-01-16"),
    feedback: "Excellent work! Clear understanding of concepts."
  },
  {
    id: "2",
    studentId: "s2",
    studentName: "Jane Smith",
    assignment: "Quiz 1 - Quadratic Equations",
    grade: "B+",
    points: 87,
    maxPoints: 100,
    percentage: 87,
    submittedAt: new Date("2024-01-15"),
    gradedAt: new Date("2024-01-16"),
    feedback: "Good work, minor calculation errors in problem 3."
  },
  {
    id: "3",
    studentId: "s3",
    studentName: "Mike Johnson",
    assignment: "Quiz 1 - Quadratic Equations",
    grade: "A-",
    points: 92,
    maxPoints: 100,
    percentage: 92,
    submittedAt: new Date("2024-01-15"),
    gradedAt: new Date("2024-01-16"),
    feedback: "Very good understanding, neat presentation."
  },
  {
    id: "4",
    studentId: "s4",
    studentName: "Sarah Wilson",
    assignment: "Quiz 1 - Quadratic Equations",
    grade: "Pending",
    points: 0,
    maxPoints: 100,
    percentage: 0,
    submittedAt: new Date("2024-01-15"),
    feedback: ""
  },
];

export function GradebookManagement() {
  const [grades, setGrades] = useState<GradeEntry[]>(mockGrades);
  const [selectedGrade, setSelectedGrade] = useState<GradeEntry | null>(null);
  const [isGradeDialogOpen, setIsGradeDialogOpen] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Partial<GradeEntry>>({});

  const handleGradeEdit = (grade: GradeEntry) => {
    setSelectedGrade(grade);
    setEditingGrade(grade);
    setIsGradeDialogOpen(true);
  };

  const handleGradeSave = () => {
    if (selectedGrade && editingGrade) {
      setGrades(grades.map(g => 
        g.id === selectedGrade.id 
          ? { ...g, ...editingGrade, gradedAt: new Date() }
          : g
      ));
      setIsGradeDialogOpen(false);
      setSelectedGrade(null);
      setEditingGrade({});
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A": return "bg-green-100 text-green-800";
      case "A-": return "bg-green-100 text-green-700";
      case "B+": return "bg-blue-100 text-blue-800";
      case "B": return "bg-blue-100 text-blue-700";
      case "C": return "bg-yellow-100 text-yellow-800";
      case "D": return "bg-orange-100 text-orange-800";
      case "F": return "bg-red-100 text-red-800";
      case "Pending": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <div>
              <CardTitle>Gradebook</CardTitle>
              <CardDescription>Manage and track student grades</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import Grades
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Grade
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Points</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {grades.map((grade) => (
                  <TableRow key={grade.id}>
                    <TableCell className="font-medium">{grade.studentName}</TableCell>
                    <TableCell>{grade.assignment}</TableCell>
                    <TableCell>
                      <Badge className={getGradeColor(grade.grade)}>
                        {grade.grade}
                      </Badge>
                    </TableCell>
                    <TableCell>{grade.points}/{grade.maxPoints}</TableCell>
                    <TableCell>{grade.percentage}%</TableCell>
                    <TableCell>
                      <Badge variant={grade.gradedAt ? "default" : "secondary"}>
                        {grade.gradedAt ? "Graded" : "Pending"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleGradeEdit(grade)}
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

      {/* Grade Editing Dialog */}
      <Dialog open={isGradeDialogOpen} onOpenChange={setIsGradeDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Grade</DialogTitle>
            <DialogDescription>
              Update grade and feedback for {selectedGrade?.studentName}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="grade" className="text-right">
                Grade
              </Label>
              <Select
                value={editingGrade.grade || ""}
                onValueChange={(value) => setEditingGrade({ ...editingGrade, grade: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">A</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B">B</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="C+">C+</SelectItem>
                  <SelectItem value="C">C</SelectItem>
                  <SelectItem value="C-">C-</SelectItem>
                  <SelectItem value="D">D</SelectItem>
                  <SelectItem value="F">F</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="points" className="text-right">
                Points
              </Label>
              <Input
                id="points"
                type="number"
                value={editingGrade.points || ""}
                onChange={(e) => setEditingGrade({ ...editingGrade, points: parseInt(e.target.value) })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="feedback" className="text-right">
                Feedback
              </Label>
              <Textarea
                id="feedback"
                value={editingGrade.feedback || ""}
                onChange={(e) => setEditingGrade({ ...editingGrade, feedback: e.target.value })}
                className="col-span-3"
                placeholder="Enter feedback for the student..."
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsGradeDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleGradeSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Grade
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
