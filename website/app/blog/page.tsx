import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  Search,
  TrendingUp,
  BookOpen,
  Shield,
  Zap,
  Users,
  Target,
} from "lucide-react"

const featuredPost = {
  title: "The Complete Guide to School ERP Implementation in 2024",
  excerpt:
    "Everything you need to know about implementing a school management system, from planning to go-live and beyond.",
  author: "Priya Sharma",
  date: "2024-01-15",
  readTime: "12 min read",
  category: "Implementation Guide",
  image: "/placeholder.svg?height=400&width=600&text=School+ERP+Guide",
  slug: "complete-guide-school-erp-implementation-2024",
}

const blogPosts = [
  {
    title: "Biometric Attendance Systems: A Complete Buyer's Guide",
    excerpt: "Compare different biometric technologies and find the best attendance solution for your institution.",
    author: "Rajesh Kumar",
    date: "2024-01-12",
    readTime: "8 min read",
    category: "Technology",
    image: "/placeholder.svg?height=300&width=400&text=Biometric+Guide",
    slug: "biometric-attendance-systems-buyers-guide",
  },
  {
    title: "Fee Automation: How Schools Increased Collection by 40%",
    excerpt: "Real case studies showing how automated fee management transforms revenue collection.",
    author: "Amit Patel",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Case Study",
    image: "/placeholder.svg?height=300&width=400&text=Fee+Automation",
    slug: "fee-automation-case-study",
  },
  {
    title: "EdTech Compliance: GDPR, FERPA, and Data Protection",
    excerpt: "Navigate the complex landscape of educational data protection and compliance requirements.",
    author: "Sarah Johnson",
    date: "2024-01-08",
    readTime: "10 min read",
    category: "Compliance",
    image: "/placeholder.svg?height=300&width=400&text=EdTech+Compliance",
    slug: "edtech-compliance-gdpr-ferpa-guide",
  },
  {
    title: "Parent Engagement Through Technology: Best Practices",
    excerpt: "Proven strategies to increase parent involvement using digital communication tools.",
    author: "Dr. Meera Singh",
    date: "2024-01-05",
    readTime: "7 min read",
    category: "Best Practices",
    image: "/placeholder.svg?height=300&width=400&text=Parent+Engagement",
    slug: "parent-engagement-technology-best-practices",
  },
  {
    title: "The ROI of School Management Systems: A Financial Analysis",
    excerpt: "Detailed breakdown of costs, savings, and return on investment for educational institutions.",
    author: "Finance Team",
    date: "2024-01-03",
    readTime: "9 min read",
    category: "Finance",
    image: "/placeholder.svg?height=300&width=400&text=ROI+Analysis",
    slug: "roi-school-management-systems-analysis",
  },
  {
    title: "Mobile-First Education: Designing for Teachers and Parents",
    excerpt: "Why mobile-first design is crucial for educational software and how to implement it effectively.",
    author: "UX Team",
    date: "2024-01-01",
    readTime: "5 min read",
    category: "Design",
    image: "/placeholder.svg?height=300&width=400&text=Mobile+First",
    slug: "mobile-first-education-design-guide",
  },
]

const categories = [
  { name: "All Posts", count: 24, icon: BookOpen },
  { name: "Implementation Guide", count: 8, icon: Target },
  { name: "Technology", count: 6, icon: Zap },
  { name: "Case Study", count: 4, icon: TrendingUp },
  { name: "Compliance", count: 3, icon: Shield },
  { name: "Best Practices", count: 3, icon: Users },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Knowledge Hub
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            EdTech Insights & Guides
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Stay updated with the latest trends, best practices, and insights in educational technology. Learn from
            experts and real-world case studies to optimize your institution's operations.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search articles..."
              className="pl-10 bg-white/80 backdrop-blur-sm border-sandstone-200"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 bg-white/80 backdrop-blur-sm sticky top-8">
              <CardHeader>
                <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-sandstone-50 transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <category.icon className="w-4 h-4 text-ashoka-blue-600" />
                      <span className="text-sm font-medium text-royal-indigo-700 group-hover:text-royal-indigo-800">
                        {category.name}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {category.count}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Featured Post */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <img
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-leaf-gold-500 text-royal-indigo-800">Featured</Badge>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <Badge variant="outline" className="w-fit mb-4 border-ashoka-blue-200 text-ashoka-blue-700">
                    {featuredPost.category}
                  </Badge>
                  <h2 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-4 leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(featuredPost.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  <Button className="w-fit bg-ashoka-blue-600 hover:bg-ashoka-blue-700 group">
                    Read Full Article
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Recent Posts */}
            <div>
              <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-8">Recent Articles</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <Card
                    key={index}
                    className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge
                        variant="outline"
                        className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border-white/50"
                      >
                        {post.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3 leading-tight group-hover:text-ashoka-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full group-hover:bg-ashoka-blue-50 group-hover:border-ashoka-blue-200 group-hover:text-ashoka-blue-700 bg-transparent"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg" className="px-8 py-6 bg-transparent">
                Load More Articles
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Stay Updated with EdTech Insights</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Get the latest articles, case studies, and industry insights delivered to your inbox. Join 10,000+ education
            professionals who trust our content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 backdrop-blur-sm"
            />
            <Button className="bg-leaf-gold-500 hover:bg-leaf-gold-600 text-royal-indigo-800 font-semibold px-8">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-white/70 mt-4">No spam, unsubscribe anytime. We respect your privacy.</p>
        </div>
      </section>
    </div>
  )
}
