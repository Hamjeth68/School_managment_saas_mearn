import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Users, Clock, DollarSign, ArrowRight, Building2, Globe } from "lucide-react"

const caseStudies = [
  {
    id: 1,
    title: "Delhi Public School Transforms Operations with 40% Efficiency Gain",
    subtitle: "How DPS Gurgaon streamlined 2000+ student operations",
    industry: "K-12 Education",
    size: "2000+ Students",
    location: "Gurgaon, India",
    image: "/placeholder.svg?height=300&width=500&text=DPS+Case+Study",
    challenge:
      "Manual attendance tracking, delayed fee collection, and poor parent communication were affecting operational efficiency.",
    solution:
      "Implemented comprehensive TaksilaSys platform with biometric attendance, automated fee management, and parent portal.",
    results: [
      { metric: "Operational Efficiency", value: "40%", description: "Increase in overall efficiency" },
      { metric: "Fee Collection", value: "95%", description: "On-time collection rate" },
      { metric: "Parent Satisfaction", value: "4.9/5", description: "Average rating" },
      { metric: "Time Saved", value: "25hrs/week", description: "Administrative time saved" },
    ],
    testimonial: {
      quote:
        "TaksilaSys transformed our 2000-student campus operations. Attendance tracking went from chaos to clockwork, and parents love the real-time updates.",
      author: "Dr. Priya Sharma",
      role: "Principal, DPS Gurgaon",
    },
    featured: true,
  },
  {
    id: 2,
    title: "Aakash Institute Scales to 50+ Centers with Unified Management",
    subtitle: "Multi-center coaching institute achieves seamless operations",
    industry: "Coaching Centers",
    size: "50+ Centers",
    location: "Pan India",
    image: "/placeholder.svg?height=300&width=500&text=Aakash+Case+Study",
    challenge: "Managing multiple coaching centers with inconsistent processes and fragmented data across locations.",
    solution:
      "Deployed TaksilaSys multi-tenant platform with centralized dashboard, standardized processes, and real-time analytics.",
    results: [
      { metric: "Centers Managed", value: "50+", description: "Unified under one platform" },
      { metric: "Student Results", value: "35%", description: "Improvement in success rate" },
      { metric: "Operational Costs", value: "20%", description: "Reduction in admin costs" },
      { metric: "Data Accuracy", value: "99.5%", description: "Across all centers" },
    ],
    testimonial: {
      quote:
        "The fee management module alone saved us 40 hours per month. Integration with our existing systems was seamless, and the support team is exceptional.",
      author: "Rajesh Kumar",
      role: "Director, Aakash Institute",
    },
    featured: false,
  },
  {
    id: 3,
    title: "St. Xavier's Achieves 98% Student Retention with Data-Driven Insights",
    subtitle: "How analytics transformed student success outcomes",
    industry: "Private School",
    size: "1500+ Students",
    location: "Kolkata, India",
    image: "/placeholder.svg?height=300&width=500&text=St+Xaviers+Case+Study",
    challenge:
      "High student dropout rates and lack of visibility into student performance patterns and early warning signs.",
    solution:
      "Implemented TaksilaSys analytics module with predictive insights, performance tracking, and intervention workflows.",
    results: [
      { metric: "Student Retention", value: "98%", description: "Up from 85%" },
      { metric: "Performance Insights", value: "360°", description: "Complete student view" },
      { metric: "Early Interventions", value: "75%", description: "Success rate" },
      { metric: "Parent Engagement", value: "90%", description: "Active participation" },
    ],
    testimonial: {
      quote:
        "From enrollment to graduation, TaksilaSys handles everything. The analytics dashboard gives us insights we never had before about student performance.",
      author: "Sister Mary Joseph",
      role: "Administrator, St. Xavier's School",
    },
    featured: false,
  },
]

const metrics = [
  {
    icon: Users,
    value: "500+",
    label: "Schools Transformed",
    description: "Across 15+ countries",
  },
  {
    icon: TrendingUp,
    value: "40%",
    label: "Average Efficiency Gain",
    description: "Operational improvement",
  },
  {
    icon: DollarSign,
    value: "₹50Cr+",
    label: "Revenue Optimized",
    description: "Through fee automation",
  },
  {
    icon: Clock,
    value: "10,000+",
    label: "Hours Saved",
    description: "Administrative time monthly",
  },
]

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Success Stories
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Real Results from Real Schools
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Discover how educational institutions worldwide have transformed their operations, improved efficiency, and
            enhanced student outcomes with TaksilaSys.
          </p>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {metrics.map((metric, index) => (
              <Card
                key={index}
                className="border-0 bg-white/80 backdrop-blur-sm text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <metric.icon className="w-8 h-8 text-ashoka-blue-600" />
                  </div>
                  <div className="text-4xl font-bold text-royal-indigo-800 mb-2">{metric.value}</div>
                  <div className="font-semibold text-royal-indigo-700 mb-2">{metric.label}</div>
                  <div className="text-sm text-muted-foreground">{metric.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          {caseStudies
            .filter((study) => study.featured)
            .map((study) => (
              <Card key={study.id} className="max-w-7xl mx-auto border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative">
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-full object-cover min-h-[400px]"
                    />
                    <Badge className="absolute top-6 left-6 bg-leaf-gold-500 text-royal-indigo-800">
                      Featured Case Study
                    </Badge>
                  </div>
                  <div className="p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">
                      <Badge variant="outline" className="border-ashoka-blue-200 text-ashoka-blue-700">
                        {study.industry}
                      </Badge>
                      <Badge variant="outline" className="border-royal-indigo-200 text-royal-indigo-700">
                        {study.size}
                      </Badge>
                    </div>

                    <h2 className="font-plus-jakarta font-bold text-3xl text-royal-indigo-800 mb-4 leading-tight">
                      {study.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{study.subtitle}</p>

                    {/* Key Results */}
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      {study.results.slice(0, 4).map((result, index) => (
                        <div key={index} className="text-center">
                          <div className="text-2xl font-bold text-ashoka-blue-600 mb-1">{result.value}</div>
                          <div className="text-sm text-muted-foreground">{result.description}</div>
                        </div>
                      ))}
                    </div>

                    <Button className="w-fit bg-ashoka-blue-600 hover:bg-ashoka-blue-700 group">
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
        </div>
      </section>

      {/* All Case Studies */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">More Success Stories</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore how different types of educational institutions have achieved remarkable results
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {caseStudies
              .filter((study) => !study.featured)
              .map((study) => (
                <Card
                  key={study.id}
                  className="group border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className="bg-white/90 text-royal-indigo-700 backdrop-blur-sm">{study.industry}</Badge>
                    </div>
                  </div>

                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        {study.size}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Globe className="w-4 h-4" />
                        {study.location}
                      </div>
                    </div>

                    <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-4 leading-tight">
                      {study.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{study.subtitle}</p>

                    {/* Challenge & Solution */}
                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-semibold text-royal-indigo-700 mb-2">Challenge:</h4>
                        <p className="text-sm text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-royal-indigo-700 mb-2">Solution:</h4>
                        <p className="text-sm text-muted-foreground">{study.solution}</p>
                      </div>
                    </div>

                    {/* Key Results */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {study.results.slice(0, 2).map((result, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-r from-sandstone-50 to-ivory-100 rounded-lg p-4 text-center"
                        >
                          <div className="text-xl font-bold text-ashoka-blue-600 mb-1">{result.value}</div>
                          <div className="text-xs text-muted-foreground">{result.description}</div>
                        </div>
                      ))}
                    </div>

                    {/* Testimonial */}
                    <div className="bg-royal-indigo-50 rounded-xl p-6 mb-6">
                      <p className="text-sm text-royal-indigo-700 italic mb-3">"{study.testimonial.quote}"</p>
                      <div className="text-xs text-muted-foreground">
                        <strong>{study.testimonial.author}</strong>, {study.testimonial.role}
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-ashoka-blue-50 group-hover:border-ashoka-blue-200 group-hover:text-ashoka-blue-700 bg-transparent"
                    >
                      View Detailed Case Study
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join hundreds of educational institutions that have transformed their operations with TaksilaSys. Start your
            journey today with a free trial or personalized demo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              Start Your Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              Schedule Success Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
