import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, BookOpen, Building2, CheckCircle, Zap, Globe, Award } from "lucide-react"

const collegeFeatures = [
  {
    icon: Users,
    title: "Student Lifecycle Management",
    description: "Complete management from admission to graduation and alumni tracking",
    benefits: ["Admission management", "Course enrollment", "Degree tracking", "Alumni network"],
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description: "Advanced academic management for higher education institutions",
    benefits: ["Semester planning", "Credit management", "Research tracking", "Faculty management"],
  },
  {
    icon: Building2,
    title: "Campus Operations",
    description: "Comprehensive campus management and resource optimization",
    benefits: ["Hostel management", "Library systems", "Event management", "Resource booking"],
  },
]

const collegeTypes = [
  { type: "Engineering Colleges", features: ["Technical curriculum", "Lab management", "Industry partnerships"] },
  { type: "Medical Colleges", features: ["Clinical rotations", "Hospital integration", "Research management"] },
  { type: "Business Schools", features: ["Case study management", "Industry projects", "Placement tracking"] },
  { type: "Universities", features: ["Multi-campus support", "Research management", "Global partnerships"] },
]

export default function CollegesPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            For Colleges & Universities
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Higher Education Excellence
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Comprehensive management system for colleges and universities. Handle complex academic structures, research
            management, and campus operations with ease.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <Award className="w-4 h-4 mr-1" />
              Academic Excellence
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Globe className="w-4 h-4 mr-1" />
              Global Standards
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Building2 className="w-4 h-4 mr-1" />
              Multi-campus Ready
            </Badge>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Higher Education Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced features designed for the complexity of higher education institutions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {collegeFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-royal-indigo-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-royal-indigo-600" />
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

      {/* College Types */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Specialized Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored features for different types of higher education institutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {collegeTypes.map((college, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <GraduationCap className="w-12 h-12 text-ashoka-blue-600 mx-auto mb-4" />
                  <CardTitle className="text-lg font-plus-jakarta text-royal-indigo-800">{college.type}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {college.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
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
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Elevate Your Institution</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Transform your college or university with comprehensive management solutions.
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
              Schedule University Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
