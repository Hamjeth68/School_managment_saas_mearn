"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, Printer, QrCode, BarChart3, TrendingUp } from "lucide-react"

// Mock ISBN lookup data
const mockBookData = {
  isbn: "9780134685991",
  title: "Effective Java",
  author: "Joshua Bloch",
  publisher: "Addison-Wesley Professional",
  publishedDate: "2017-12-27",
  pages: 416,
  language: "English",
  category: "Computer Science",
  description: "The definitive guide to Java programming language best practices.",
  coverImage: "/effective-java-book-cover.png",
}

const readingAnalytics = [
  { book: "Effective Java", borrowed: 45, avgDuration: 14, rating: 4.8 },
  { book: "Clean Code", borrowed: 38, avgDuration: 21, rating: 4.6 },
  { book: "Design Patterns", borrowed: 32, avgDuration: 28, rating: 4.4 },
  { book: "Java Concurrency", borrowed: 28, avgDuration: 35, rating: 4.2 },
]

const finePolicies = [
  { type: "Standard Books", dailyFine: 2, maxFine: 100, gracePeriod: 3 },
  { type: "Reference Books", dailyFine: 5, maxFine: 200, gracePeriod: 1 },
  { type: "Rare Books", dailyFine: 10, maxFine: 500, gracePeriod: 0 },
  { type: "Magazines", dailyFine: 1, maxFine: 30, gracePeriod: 7 },
]

export default function ISBNLookup() {
  const [isbn, setIsbn] = useState("")
  const [bookData, setBookData] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleLookup = async () => {
    setLoading(true)
    // Mock API call delay
    setTimeout(() => {
      setBookData(mockBookData)
      setLoading(false)
    }, 1000)
  }

  const generateBarcode = () => {
    // Mock barcode generation
    console.log("Generating barcode for:", bookData?.isbn)
  }

  const generateQR = () => {
    // Mock QR code generation
    console.log("Generating QR code for:", bookData?.isbn)
  }

  return (
    <div className="space-y-6">
      {/* ISBN Lookup Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            ISBN Lookup
          </CardTitle>
          <CardDescription>Search for book information using ISBN</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="isbn">ISBN Number</Label>
              <Input
                id="isbn"
                placeholder="Enter ISBN (e.g., 9780134685991)"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleLookup} disabled={loading || !isbn}>
                {loading ? "Searching..." : "Lookup"}
              </Button>
            </div>
          </div>

          {bookData && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <img
                  src={bookData.coverImage || "/placeholder.svg"}
                  alt={bookData.title}
                  className="w-32 h-48 object-cover rounded-lg border"
                />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={generateBarcode}>
                    <Printer className="h-4 w-4 mr-2" />
                    Print Barcode
                  </Button>
                  <Button variant="outline" size="sm" onClick={generateQR}>
                    <QrCode className="h-4 w-4 mr-2" />
                    Generate QR
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium">Title</Label>
                  <p className="text-lg font-semibold">{bookData.title}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Author</Label>
                  <p>{bookData.author}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Publisher</Label>
                  <p>{bookData.publisher}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Pages</Label>
                    <p>{bookData.pages}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Language</Label>
                    <p>{bookData.language}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Category</Label>
                  <Badge variant="secondary">{bookData.category}</Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm text-muted-foreground">{bookData.description}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Fine Policies Section */}
      <Card>
        <CardHeader>
          <CardTitle>Fine Policies</CardTitle>
          <CardDescription>Configure late return penalties by book type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {finePolicies.map((policy, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">{policy.type}</h4>
                  <p className="text-sm text-muted-foreground">Grace period: {policy.gracePeriod} days</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹{policy.dailyFine}/day</p>
                  <p className="text-sm text-muted-foreground">Max: ₹{policy.maxFine}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reading Analytics Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Reading Analytics
          </CardTitle>
          <CardDescription>Popular books and reading patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {readingAnalytics.map((book, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <BookOpen className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium">{book.book}</h4>
                    <p className="text-sm text-muted-foreground">Avg. reading time: {book.avgDuration} days</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium">{book.borrowed} borrows</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Rating: {book.rating}/5</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
