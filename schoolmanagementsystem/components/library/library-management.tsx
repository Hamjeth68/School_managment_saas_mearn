"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, BookOpen, Users, Clock, AlertTriangle } from "lucide-react"
import { mockLibraryBooks, mockBookIssues } from "@/lib/administrative-data"
import ISBNLookup from "./isbn-lookup"

export function LibraryManagement() {
  const [books] = useState(mockLibraryBooks)
  const [issues] = useState(mockBookIssues)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalBooks = books.reduce((sum, book) => sum + book.totalCopies, 0)
  const availableBooks = books.reduce((sum, book) => sum + book.availableCopies, 0)
  const issuedBooks = totalBooks - availableBooks
  const overdueBooks = issues.filter((issue) => issue.status === "overdue").length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Books</p>
                <p className="text-2xl font-bold">{totalBooks}</p>
              </div>
              <BookOpen className="h-8 w-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-green-600">{availableBooks}</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Issued</p>
                <p className="text-2xl font-bold text-blue-600">{issuedBooks}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{overdueBooks}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Library Management Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Library Management</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="books" className="space-y-4">
            <TabsList>
              <TabsTrigger value="books">Books</TabsTrigger>
              <TabsTrigger value="issues">Book Issues</TabsTrigger>
              <TabsTrigger value="isbn">ISBN Lookup</TabsTrigger>
            </TabsList>

            <TabsContent value="books" className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search books..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Book
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Total Copies</TableHead>
                    <TableHead>Available</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBooks.map((book) => (
                    <TableRow key={book.id}>
                      <TableCell className="font-medium">{book.title}</TableCell>
                      <TableCell>{book.author}</TableCell>
                      <TableCell>{book.category}</TableCell>
                      <TableCell>{book.totalCopies}</TableCell>
                      <TableCell>
                        <Badge variant={book.availableCopies > 0 ? "default" : "destructive"}>
                          {book.availableCopies}
                        </Badge>
                      </TableCell>
                      <TableCell>{book.location}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            Issue
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="issues" className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Fine</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issues.map((issue) => (
                    <TableRow key={issue.id}>
                      <TableCell className="font-medium">{issue.bookTitle}</TableCell>
                      <TableCell>{issue.studentName}</TableCell>
                      <TableCell>{issue.issueDate.toLocaleDateString()}</TableCell>
                      <TableCell>{issue.dueDate.toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={issue.status === "overdue" ? "destructive" : "default"}>
                          {issue.status === "overdue" && <Clock className="h-3 w-3 mr-1" />}
                          {issue.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{issue.fineAmount ? `$${issue.fineAmount}` : "-"}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          {issue.status === "issued" ? "Return" : "View"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="isbn" className="space-y-4">
              <ISBNLookup />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
