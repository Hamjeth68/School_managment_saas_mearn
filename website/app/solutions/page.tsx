import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  BookOpen,
  UserCheck,
  Heart,
  Building2,
  TrendingUp,
  Clock,
  Shield,
  Target,
  CheckCircle,
  ArrowRight,
} from "lucide-react"

const solutions = [
  {
    id: "schools",
    title: "For Schools",
    icon: GraduationCap,
    description: "Complete K-12 school management solution",
    color: "ashoka-blue",
    outcomes: [
      "40% reduction in administrative workload",
      "95% improvement in parent satisfaction",
      "30% increase in operational efficiency",
    ],
    benefits: [
      "Streamlined admissions and enrollment",
      "Automated attendance and fee collection",
      "Comprehensive academic management",
    ],
    kpis: {
      efficiency: "40%",
      satisfaction: "95%",
      automation: "85%",
    },
    features: [
      "Student Information System",
      "Academic Management",
      "Fee Management",
      "Parent Portal",
      "Transport Management",
      "Library Management",
    ],
  },
  {
    id: "principals",
    title: "For Principals",
    icon: UserCheck,
    description: "Executive dashboard and oversight tools",
    color: "royal-indigo",
    outcomes: [
      "Real-time visibility into all operations",
      "Data-driven decision making capabilities",
      "50% faster report generation",
    ],
    benefits: [
      "Executive dashboards with key metrics",
      "Automated compliance reporting",
      "Performance analytics and insights",
    ],
    kpis: {
      visibility: "100%",
      reporting: "50%",
      insights: "360°",
    },
    features: [
      "Executive Dashboard",
      "Performance Analytics",
      "Compliance Reports",
      "Budget Management",
      "Staff Performance",
      "Strategic Planning",
    ],
  },
  {
    id: "teachers",
    title: "For Teachers",
    icon: BookOpen,
    description: "Teaching tools and classroom management",
    color: "leaf-gold",
    outcomes: ["60% time saved on administrative tasks", "Enhanced student engagement", "Improved learning outcomes"],
    benefits: [
      "Digital gradebook and assessment tools",
      "Lesson planning and curriculum mapping",
      "Student progress tracking",
    ],
    kpis: {
      timeSaved: "60%",
      engagement: "75%",
      outcomes: "25%",
    },
    features: [
      "Digital Gradebook",
      "Lesson Planning",
      "Assignment Management",
      "Student Analytics",
      "Parent Communication",
      "Resource Library",
    ],
  },
  {
    id: "parents",
    title: "For Parents",
    icon: Heart,
    description: "Stay connected with your child's education",
    color: "sandstone",
    outcomes: [
      "Real-time updates on child's progress",
      "Seamless communication with teachers",
      "Easy fee payment and tracking",
    ],
    benefits: [
      "Mobile app for instant notifications",
      "Direct messaging with teachers",
      "Academic progress monitoring",
    ],
    kpis: {
      engagement: "90%",
      satisfaction: "4.8/5",
      communication: "Real-time",
    },
    features: [
      "Student Progress Tracking",
      "Attendance Monitoring",
      "Fee Payment Portal",
      "Teacher Communication",
      "Event Notifications",
      "Transport Tracking",
    ],
  },
  {
    id: "coaching",
    title: "For Coaching Centers",
    icon: Target,
    description: "Specialized tools for competitive exam preparation",
    color: "ashoka-blue",
    outcomes: ["35% improvement in student results", "Automated batch management", "Enhanced test series delivery"],
    benefits: ["Batch-wise performance tracking", "Mock test and analysis tools", "Result prediction algorithms"],
    kpis: {
      results: "35%",
      automation: "80%",
      accuracy: "92%",
    },
    features: [
      "Batch Management",
      "Mock Test Platform",
      "Performance Analytics",
      "Doubt Resolution",
      "Study Material Library",
      "Rank Prediction",
    ],
  },
  {
    id: "owners",
    title: "For School Owners",
    icon: Building2,
    description: "Multi-campus management and business intelligence",
    color: "royal-indigo",
    outcomes: [
      "Centralized control over multiple campuses",
      "Revenue optimization insights",
      "Operational cost reduction",
    ],
    benefits: ["Multi-campus dashboard", "Financial consolidation", "Franchise management tools"],
    kpis: {
      control: "Multi-campus",
      revenue: "25%",
      costs: "20%",
    },
    features: [
      "Multi-Campus Dashboard",
      "Financial Consolidation",
      "Franchise Management",
      "Brand Compliance",
      "Resource Allocation",
      "Growth Analytics",
    ],
  },
]

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Tailored Solutions
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Solutions for Every Stakeholder
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From school owners to parents, TaksilaSys provides specialized tools and insights for every member of the
            educational ecosystem. Experience governance-grade efficiency tailored to your role.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {solutions.map((solution, index) => (
              <Card
                key={solution.id}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`w-16 h-16 bg-${solution.color}-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <solution.icon className={`w-8 h-8 text-${solution.color}-600`} />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-plus-jakarta text-royal-indigo-800">
                        {solution.title}
                      </CardTitle>
                      <p className="text-muted-foreground">{solution.description}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-8">
                  {/* Key Outcomes */}
                  <div>
                    <h3 className="font-semibold text-royal-indigo-700 mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Key Outcomes
                    </h3>
                    <div className="space-y-3">
                      {solution.outcomes.map((outcome, outcomeIndex) => (
                        <div key={outcomeIndex} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-leaf-gold-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="font-semibold text-royal-indigo-700 mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Core Benefits
                    </h3>
                    <div className="space-y-3">
                      {solution.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-ashoka-blue-500 rounded-full flex-shrink-0 mt-2" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* KPI Snapshot */}
                  <div className="bg-gradient-to-r from-sandstone-50 to-ivory-100 rounded-xl p-6">
                    <h3 className="font-semibold text-royal-indigo-700 mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      KPI Snapshot
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(solution.kpis).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className={`text-2xl font-bold text-${solution.color}-600 mb-1`}>{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h3 className="font-semibold text-royal-indigo-700 mb-4">Key Features</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {solution.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="outline" className="justify-start text-xs py-1">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button className={`w-full bg-${solution.color}-600 hover:bg-${solution.color}-700 group`}>
                    Explore {solution.title}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">
            Success Stories Across All Stakeholders
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
            See how different stakeholders have transformed their educational experience with TaksilaSys
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
              <CardContent className="p-8 text-center">
                <div className="text-4xl font-bold text-leaf-gold-400 mb-2">500+</div>
                <div className="text-lg font-semibold mb-2">Schools Transformed</div>
                <div className="text-sm text-white/80">Across 15+ countries</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
              <CardContent className="p-8 text-center">
                <div className="text-4xl font-bold text-leaf-gold-400 mb-2">1M+</div>
                <div className="text-lg font-semibold mb-2">Students Managed</div>
                <div className="text-sm text-white/80">Daily active users</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
              <CardContent className="p-8 text-center">
                <div className="text-4xl font-bold text-leaf-gold-400 mb-2">4.9/5</div>
                <div className="text-lg font-semibold mb-2">User Satisfaction</div>
                <div className="text-sm text-white/80">Across all stakeholders</div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              Start Your Transformation Journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
