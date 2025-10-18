import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  BookOpen,
  Code,
  Settings,
  Users,
  Shield,
  Zap,
  ArrowRight,
  ExternalLink,
  Download,
  Play,
  FileText,
} from "lucide-react"

const quickStart = [
  {
    title: "Getting Started",
    description: "Set up your TaksilaSys account and basic configuration",
    time: "5 min read",
    icon: Zap,
    link: "/docs/getting-started",
  },
  {
    title: "User Management",
    description: "Add users, assign roles, and manage permissions",
    time: "8 min read",
    icon: Users,
    link: "/docs/user-management",
  },
  {
    title: "Student Enrollment",
    description: "Import and manage student data effectively",
    time: "10 min read",
    icon: BookOpen,
    link: "/docs/student-enrollment",
  },
  {
    title: "API Integration",
    description: "Connect TaksilaSys with your existing systems",
    time: "15 min read",
    icon: Code,
    link: "/docs/api-integration",
  },
]

const categories = [
  {
    title: "Getting Started",
    description: "Everything you need to know to get up and running",
    icon: Zap,
    articles: 12,
    topics: [
      "Account Setup",
      "Initial Configuration",
      "User Onboarding",
      "First Steps",
      "Basic Navigation",
      "Dashboard Overview",
    ],
  },
  {
    title: "User Guides",
    description: "Step-by-step guides for all user roles",
    icon: Users,
    articles: 24,
    topics: [
      "Principal Dashboard",
      "Teacher Portal",
      "Parent App",
      "Student Portal",
      "Admin Panel",
      "Staff Management",
    ],
  },
  {
    title: "Features & Modules",
    description: "Detailed documentation for each TaksilaSys module",
    icon: Settings,
    articles: 36,
    topics: ["Attendance Management", "Fee Management", "LMS & Exams", "Communication", "Transport & GPS", "Analytics"],
  },
  {
    title: "API Documentation",
    description: "Complete API reference and integration guides",
    icon: Code,
    articles: 18,
    topics: ["REST API", "Webhooks", "SDKs", "Authentication", "Rate Limits", "Examples"],
  },
  {
    title: "Security & Compliance",
    description: "Security features, compliance, and best practices",
    icon: Shield,
    articles: 15,
    topics: ["Data Security", "GDPR Compliance", "FERPA Guidelines", "Access Control", "Audit Logs", "Backups"],
  },
  {
    title: "Integrations",
    description: "Connect with third-party tools and services",
    icon: Zap,
    articles: 21,
    topics: [
      "Payment Gateways",
      "Biometric Devices",
      "SMS Providers",
      "Email Services",
      "Google Workspace",
      "Microsoft 365",
    ],
  },
]

const popularArticles = [
  {
    title: "How to Set Up Biometric Attendance",
    category: "Integrations",
    views: "12.5k",
    rating: 4.9,
  },
  {
    title: "Complete Fee Management Setup Guide",
    category: "Features",
    views: "8.2k",
    rating: 4.8,
  },
  {
    title: "Parent Communication Best Practices",
    category: "User Guides",
    views: "6.7k",
    rating: 4.7,
  },
  {
    title: "API Authentication and Security",
    category: "API",
    views: "5.1k",
    rating: 4.9,
  },
  {
    title: "Multi-Campus Management Setup",
    category: "Getting Started",
    views: "4.3k",
    rating: 4.6,
  },
]

const resources = [
  {
    title: "Video Tutorials",
    description: "Step-by-step video guides for all features",
    icon: Play,
    count: "50+ videos",
    link: "/docs/videos",
  },
  {
    title: "API Reference",
    description: "Complete API documentation with examples",
    icon: Code,
    count: "200+ endpoints",
    link: "/docs/api",
  },
  {
    title: "Download Center",
    description: "Mobile apps, user guides, and resources",
    icon: Download,
    count: "20+ downloads",
    link: "/docs/downloads",
  },
  {
    title: "Release Notes",
    description: "Latest updates and feature releases",
    icon: FileText,
    count: "Monthly updates",
    link: "/docs/releases",
  },
]

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Documentation
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            TaksilaSys Documentation
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Everything you need to know about TaksilaSys. From getting started guides to advanced API documentation,
            find answers to all your questions.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search documentation..."
              className="pl-12 pr-4 py-4 text-lg bg-white/80 backdrop-blur-sm border-sandstone-200 rounded-2xl"
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-ashoka-blue-600 hover:bg-ashoka-blue-700">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Quick Start Guides</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get up and running quickly with these essential guides
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {quickStart.map((guide, index) => (
              <Card
                key={index}
                className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-ashoka-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-ashoka-blue-200 transition-colors">
                    <guide.icon className="w-6 h-6 text-ashoka-blue-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-lg text-royal-indigo-800 mb-3 group-hover:text-ashoka-blue-600 transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{guide.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {guide.time}
                    </Badge>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-ashoka-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Categories */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Browse by Category</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Find detailed documentation organized by topic and feature
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-royal-indigo-100 rounded-xl flex items-center justify-center group-hover:bg-royal-indigo-200 transition-colors">
                      <category.icon className="w-6 h-6 text-royal-indigo-600" />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {category.articles} articles
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800 group-hover:text-ashoka-blue-600 transition-colors">
                    {category.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {category.topics.slice(0, 4).map((topic, topicIndex) => (
                      <div
                        key={topicIndex}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-ashoka-blue-600 cursor-pointer transition-colors"
                      >
                        <div className="w-1.5 h-1.5 bg-leaf-gold-500 rounded-full" />
                        {topic}
                      </div>
                    ))}
                    {category.topics.length > 4 && (
                      <div className="text-sm text-ashoka-blue-600 cursor-pointer hover:underline">
                        +{category.topics.length - 4} more topics
                      </div>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-ashoka-blue-50 group-hover:border-ashoka-blue-200 group-hover:text-ashoka-blue-700 bg-transparent"
                  >
                    Browse {category.title}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Popular Articles</h2>
              <p className="text-xl text-muted-foreground">Most viewed and highest rated documentation</p>
            </div>

            <div className="space-y-4">
              {popularArticles.map((article, index) => (
                <Card
                  key={index}
                  className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-royal-indigo-800 group-hover:text-ashoka-blue-600 transition-colors">
                            {article.title}
                          </h3>
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{article.views} views</span>
                          <div className="flex items-center gap-1">
                            <span>★</span>
                            <span>{article.rating}</span>
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-ashoka-blue-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Additional Resources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore more ways to learn and get the most out of TaksilaSys
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {resources.map((resource, index) => (
              <Card
                key={index}
                className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 text-center cursor-pointer"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-leaf-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-leaf-gold-200 transition-colors">
                    <resource.icon className="w-8 h-8 text-leaf-gold-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3 group-hover:text-ashoka-blue-600 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{resource.description}</p>
                  <Badge variant="outline" className="mb-6">
                    {resource.count}
                  </Badge>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-ashoka-blue-50 group-hover:border-ashoka-blue-200 group-hover:text-ashoka-blue-700 bg-transparent"
                  >
                    Explore
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Help & Support */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Need More Help?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Can't find what you're looking for? Our support team is here to help you succeed with TaksilaSys.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              Contact Support
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              Join Community Forum
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
