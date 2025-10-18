import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Target, BarChart3, Users, Trophy, CheckCircle, Zap, TrendingUp, BookOpen } from "lucide-react"

const coachingFeatures = [
  {
    icon: Target,
    title: "Batch Management",
    description: "Organize students into batches based on courses and performance levels",
    benefits: ["Course-wise batches", "Performance grouping", "Flexible scheduling", "Capacity management"],
  },
  {
    icon: BarChart3,
    title: "Performance Tracking",
    description: "Monitor student progress and predict exam success rates",
    benefits: ["Mock test analysis", "Rank prediction", "Weakness identification", "Progress reports"],
  },
  {
    icon: Trophy,
    title: "Result Analytics",
    description: "Comprehensive analysis of student results and center performance",
    benefits: ["Success rate tracking", "Center comparisons", "Teacher effectiveness", "ROI analysis"],
  },
]

const examTypes = [
  { exam: "JEE Main/Advanced", features: ["Physics, Chemistry, Maths", "Mock tests", "Rank prediction"] },
  { exam: "NEET", features: ["Biology, Chemistry, Physics", "Medical entrance prep", "All India ranking"] },
  { exam: "UPSC", features: ["Prelims & Mains", "Current affairs", "Essay writing"] },
  { exam: "Banking/SSC", features: ["Quantitative aptitude", "Reasoning", "General awareness"] },
]

export default function CoachingPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            For Coaching Centers
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Competitive Exam Success Platform
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Specialized tools for coaching institutes focused on competitive exam preparation. Track performance,
            predict results, and maximize student success rates.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <Trophy className="w-4 h-4 mr-1" />
              35% Better Results
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <TrendingUp className="w-4 h-4 mr-1" />
              Predictive Analytics
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Users className="w-4 h-4 mr-1" />
              Multi-center Support
            </Badge>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Built for Coaching Excellence
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Specialized features designed for competitive exam preparation institutes
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {coachingFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-leaf-gold-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-leaf-gold-600" />
                  </div>
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{feature.title}</CardTitle>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Types */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Supported Exam Types</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive support for all major competitive examinations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {examTypes.map((exam, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <BookOpen className="w-10 h-10 text-ashoka-blue-600 mx-auto mb-4" />
                  <CardTitle className="text-lg font-plus-jakarta text-royal-indigo-800">{exam.exam}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {exam.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Boost Your Success Rates</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Help more students achieve their dreams with data-driven coaching management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              See Coaching Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
