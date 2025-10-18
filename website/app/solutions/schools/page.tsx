import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, BookOpen, TrendingUp, CheckCircle, Zap, Target, Shield } from "lucide-react"

const schoolFeatures = [
  {
    icon: Users,
    title: "Student Information System",
    description: "Complete student lifecycle management from admission to graduation",
    benefits: [
      "Centralized student records",
      "Academic history tracking",
      "Parent portal access",
      "Document management",
    ],
  },
  {
    icon: BookOpen,
    title: "Academic Management",
    description: "Comprehensive academic planning and curriculum management",
    benefits: ["Curriculum planning", "Timetable management", "Exam scheduling", "Grade management"],
  },
  {
    icon: TrendingUp,
    title: "Performance Analytics",
    description: "Data-driven insights for academic improvement",
    benefits: ["Student performance tracking", "Teacher effectiveness", "Class analytics", "Predictive insights"],
  },
]

const schoolTypes = [
  { type: "Primary Schools", students: "100-500", features: ["Basic SIS", "Parent Communication", "Simple Analytics"] },
  {
    type: "Secondary Schools",
    students: "500-1500",
    features: ["Full Academic Suite", "Advanced Analytics", "Multi-campus"],
  },
  {
    type: "International Schools",
    students: "200-2000",
    features: ["Global Curriculum", "Multi-language", "Advanced Features"],
  },
]

export default function SchoolsPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            For Schools
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Complete K-12 School Management
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Streamline every aspect of school operations with our comprehensive management system. From student
            information to academic planning, manage it all with efficiency and precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              500+ Schools Trust Us
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Shield className="w-4 h-4 mr-1" />
              Secure & Compliant
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Target className="w-4 h-4 mr-1" />
              40% Efficiency Gain
            </Badge>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Everything Schools Need</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive features designed specifically for K-12 educational institutions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {schoolFeatures.map((feature, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-ashoka-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-ashoka-blue-600" />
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

      {/* School Types */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              Solutions by School Type
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored solutions for different types of educational institutions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {schoolTypes.map((school, index) => (
              <Card key={index} className="border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <GraduationCap className="w-12 h-12 text-leaf-gold-600 mx-auto mb-4" />
                  <CardTitle className="text-xl font-plus-jakarta text-royal-indigo-800">{school.type}</CardTitle>
                  <Badge className="bg-ashoka-blue-100 text-ashoka-blue-700">{school.students} Students</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  {school.features.map((feature, featureIndex) => (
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
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Transform Your School Today</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join hundreds of schools that have streamlined their operations with TaksilaSys.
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
              Schedule School Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
