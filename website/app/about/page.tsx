import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Globe, MapPin, Linkedin, Twitter, Building2, Lightbulb, Shield } from "lucide-react"

const timeline = [
  {
    year: "2020",
    title: "The Takshashila Inspiration",
    description:
      "Founded with the vision of bringing ancient Takshashila's governance principles to modern education management.",
    milestone: "Company Founded",
  },
  {
    year: "2021",
    title: "First Product Launch",
    description: "Launched our core attendance and fee management modules, serving our first 50 schools.",
    milestone: "50 Schools",
  },
  {
    year: "2022",
    title: "Rapid Growth",
    description: "Expanded to comprehensive school management with LMS, communication, and analytics modules.",
    milestone: "500 Schools",
  },
  {
    year: "2023",
    title: "International Expansion",
    description: "Extended operations to 15+ countries with localized features and compliance standards.",
    milestone: "15+ Countries",
  },
  {
    year: "2024",
    title: "AI-Powered Insights",
    description: "Introduced AI-driven analytics and predictive insights for educational outcomes.",
    milestone: "1M+ Students",
  },
]

const values = [
  {
    icon: Shield,
    title: "Order & Discipline",
    description: "Like the Mauryan Empire's administrative excellence, we bring systematic order to educational chaos.",
    color: "royal-indigo",
  },
  {
    icon: Globe,
    title: "Universal Access",
    description:
      "Making quality education management accessible to institutions worldwide, regardless of size or budget.",
    color: "ashoka-blue",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description: "Inspired by Takshashila's spirit of knowledge, we continuously innovate and improve our platform.",
    color: "leaf-gold",
  },
  {
    icon: Heart,
    title: "Student-Centric",
    description: "Every feature is designed with student success and educational outcomes at the center.",
    color: "sandstone",
  },
]

const team = [
  {
    name: "Rajesh Kumar",
    role: "CEO & Co-Founder",
    bio: "Former education technology leader with 15+ years of experience in scaling EdTech platforms.",
    image: "/placeholder.svg?height=200&width=200&text=Rajesh",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Priya Sharma",
    role: "CTO & Co-Founder",
    bio: "Technology visionary with expertise in building secure, scalable educational software systems.",
    image: "/placeholder.svg?height=200&width=200&text=Priya",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Amit Patel",
    role: "VP of Product",
    bio: "Product strategist focused on user experience and educational workflow optimization.",
    image: "/placeholder.svg?height=200&width=200&text=Amit",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sarah Johnson",
    role: "VP of International",
    bio: "Global expansion expert leading our international growth and localization efforts.",
    image: "/placeholder.svg?height=200&width=200&text=Sarah",
    linkedin: "#",
    twitter: "#",
  },
]

const careers = [
  {
    title: "Senior Full Stack Developer",
    department: "Engineering",
    location: "Bangalore, India",
    type: "Full-time",
  },
  {
    title: "Product Manager - Mobile",
    department: "Product",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Mumbai, India",
    type: "Full-time",
  },
  {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Bangalore, India",
    type: "Full-time",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Our Story
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            From Takshashila to TaksilaSys
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Inspired by the ancient university of Takshashila, we're building the future of educational governance. Our
            mission is simple: bring order, access, and learning excellence to every educational institution worldwide.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600 rounded-3xl p-12 text-white mb-16">
              <h2 className="font-plus-jakarta font-bold text-4xl mb-6">Our Mission</h2>
              <p className="text-2xl font-light leading-relaxed mb-8">"Order. Access. Learning for all."</p>
              <p className="text-lg opacity-90 leading-relaxed">
                We democratize quality education management by providing institutions worldwide with governance-grade
                tools that bring systematic order to educational operations, ensuring every student receives the
                attention and resources they deserve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From a vision inspired by ancient wisdom to a modern platform serving millions
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-ashoka-blue-200"></div>

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div key={index} className="relative flex items-start gap-8">
                    {/* Timeline dot */}
                    <div className="w-16 h-16 bg-ashoka-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 relative z-10">
                      {item.year}
                    </div>

                    {/* Content */}
                    <Card className="flex-1 bg-white/80 backdrop-blur-sm border-0 hover:shadow-lg transition-shadow">
                      <CardContent className="p-8">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800">{item.title}</h3>
                          <Badge className="bg-leaf-gold-100 text-leaf-gold-700">{item.milestone}</Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Principles that guide everything we do, inspired by ancient wisdom and modern innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm text-center"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 bg-${value.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <value.icon className={`w-8 h-8 text-${value.color}-600`} />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experienced leaders passionate about transforming education through technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-2">{member.name}</h3>
                  <p className="text-ashoka-blue-600 font-semibold mb-4">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{member.bio}</p>
                  <div className="flex justify-center gap-3">
                    <Button variant="outline" size="sm" className="w-10 h-10 p-0 bg-transparent">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="w-10 h-10 p-0 bg-transparent">
                      <Twitter className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Join Our Mission</h2>
              <p className="text-xl text-muted-foreground">
                Help us build the future of education management. We're looking for passionate individuals who want to
                make a real impact on education worldwide.
              </p>
            </div>

            <div className="space-y-4 mb-12">
              {careers.map((job, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-royal-indigo-800 text-lg mb-2">{job.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-4 h-4" />
                            {job.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {job.type}
                          </Badge>
                        </div>
                      </div>
                      <Button className="bg-ashoka-blue-600 hover:bg-ashoka-blue-700">Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <p className="text-muted-foreground mb-6">
                Don't see a role that fits? We're always looking for talented individuals.
              </p>
              <Button variant="outline" className="border-ashoka-blue-200 text-ashoka-blue-700 bg-transparent">
                View All Openings
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">
            Ready to Transform Education Together?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Whether you're an educator, institution, or technology partner, let's work together to bring
            governance-grade efficiency to education worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              Partner With Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              Contact Leadership
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
