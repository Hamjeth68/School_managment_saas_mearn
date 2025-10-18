import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Clock, Video, Users, CheckCircle, Play, Star, Shield } from "lucide-react"

const demoTypes = [
  {
    title: "Quick Overview",
    duration: "15 minutes",
    description: "Perfect for busy decision-makers who want to see key features quickly",
    features: ["Core modules overview", "Key benefits", "Pricing discussion", "Q&A session"],
    icon: Clock,
    popular: false,
  },
  {
    title: "Comprehensive Demo",
    duration: "45 minutes",
    description: "Detailed walkthrough of all features tailored to your institution type",
    features: [
      "Complete platform tour",
      "Role-based demonstrations",
      "Integration possibilities",
      "Implementation timeline",
      "Custom Q&A",
    ],
    icon: Video,
    popular: true,
  },
  {
    title: "Technical Deep Dive",
    duration: "60 minutes",
    description: "For IT teams and technical stakeholders who need detailed technical information",
    features: [
      "Architecture overview",
      "Security & compliance",
      "API demonstrations",
      "Integration scenarios",
      "Technical Q&A",
    ],
    icon: Users,
    popular: false,
  },
]

const timeSlots = [
  "9:00 AM - 9:30 AM IST",
  "10:00 AM - 10:30 AM IST",
  "11:00 AM - 11:30 AM IST",
  "2:00 PM - 2:30 PM IST",
  "3:00 PM - 3:30 PM IST",
  "4:00 PM - 4:30 PM IST",
  "5:00 PM - 5:30 PM IST",
]

const benefits = [
  {
    icon: CheckCircle,
    title: "Personalized Experience",
    description: "Demo tailored to your specific institution type and requirements",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Led by our product experts who understand educational workflows",
  },
  {
    icon: Shield,
    title: "No Commitment",
    description: "Free demo with no obligation to purchase or provide payment details",
  },
  {
    icon: Star,
    title: "Instant Value",
    description: "See immediate benefits and ROI potential for your institution",
  },
]

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Live Demo
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            See TaksilaSys in Action
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Book a personalized demo and discover how TaksilaSys can transform your institution's operations. Our
            experts will show you exactly how our platform works for your specific needs.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-green-100 text-green-700">
              <CheckCircle className="w-4 h-4 mr-1" />
              No Credit Card Required
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Calendar className="w-4 h-4 mr-1" />
              Same Day Scheduling
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Video className="w-4 h-4 mr-1" />
              Interactive Demo
            </Badge>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {/* Demo Types */}
          <div className="lg:col-span-1">
            <h2 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-6">Choose Your Demo Type</h2>
            <div className="space-y-4">
              {demoTypes.map((demo, index) => (
                <Card
                  key={index}
                  className={`border-0 bg-white/80 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:shadow-lg ${demo.popular ? "ring-2 ring-leaf-gold-200" : ""}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-ashoka-blue-100 rounded-xl flex items-center justify-center">
                          <demo.icon className="w-5 h-5 text-ashoka-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-royal-indigo-800">{demo.title}</h3>
                          <p className="text-sm text-muted-foreground">{demo.duration}</p>
                        </div>
                      </div>
                      {demo.popular && (
                        <Badge className="bg-leaf-gold-100 text-leaf-gold-700 text-xs">Most Popular</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{demo.description}</p>
                    <div className="space-y-2">
                      {demo.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span className="text-xs text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Benefits */}
            <div className="mt-8">
              <h3 className="font-semibold text-royal-indigo-800 mb-4">Why Book a Demo?</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <benefit.icon className="w-5 h-5 text-leaf-gold-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-royal-indigo-700 text-sm">{benefit.title}</h4>
                      <p className="text-xs text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <Calendar className="w-6 h-6" />
                  Book Your Demo
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll schedule your personalized demo within 2 hours.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">First Name *</label>
                    <Input placeholder="Enter your first name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Last Name *</label>
                    <Input placeholder="Enter your last name" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Email Address *</label>
                    <Input type="email" placeholder="Enter your email address" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Phone Number *</label>
                    <Input type="tel" placeholder="Enter your phone number" />
                  </div>
                </div>

                {/* Institution Information */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-royal-indigo-800 mb-4">Institution Details</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Institution Name *</label>
                      <Input placeholder="Enter your institution name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Your Role *</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="principal">Principal/Director</SelectItem>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="it">IT Manager</SelectItem>
                          <SelectItem value="teacher">Teacher</SelectItem>
                          <SelectItem value="owner">School Owner</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Institution Type *</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select institution type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="school">K-12 School</SelectItem>
                          <SelectItem value="coaching">Coaching Center</SelectItem>
                          <SelectItem value="college">College/University</SelectItem>
                          <SelectItem value="preschool">Preschool</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">
                        Number of Students *
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select student count" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-100">0-100 students</SelectItem>
                          <SelectItem value="101-500">101-500 students</SelectItem>
                          <SelectItem value="501-1000">501-1000 students</SelectItem>
                          <SelectItem value="1001-2000">1001-2000 students</SelectItem>
                          <SelectItem value="2000+">2000+ students</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Demo Preferences */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-royal-indigo-800 mb-4">Demo Preferences</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Demo Type *</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select demo type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quick">Quick Overview (15 min)</SelectItem>
                          <SelectItem value="comprehensive">Comprehensive Demo (45 min)</SelectItem>
                          <SelectItem value="technical">Technical Deep Dive (60 min)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">
                        Preferred Time Slot
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select preferred time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((slot, index) => (
                            <SelectItem key={index} value={slot}>
                              {slot}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">
                      Specific Areas of Interest
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        "Attendance Management",
                        "Fee Management",
                        "LMS & Exams",
                        "Parent Communication",
                        "Transport & GPS",
                        "Analytics & Reports",
                      ].map((area, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Checkbox id={`area-${index}`} />
                          <label htmlFor={`area-${index}`} className="text-sm text-muted-foreground">
                            {area}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">
                    Additional Questions or Requirements
                  </label>
                  <Textarea
                    placeholder="Tell us about any specific requirements, current challenges, or questions you'd like us to address during the demo..."
                    rows={4}
                  />
                </div>

                {/* Terms */}
                <div className="flex items-start space-x-2">
                  <Checkbox id="terms" />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I agree to receive communications from TaksilaSys and understand that I can unsubscribe at any time.
                    By submitting this form, I agree to the{" "}
                    <a href="/privacy" className="text-ashoka-blue-600 hover:underline">
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a href="/terms" className="text-ashoka-blue-600 hover:underline">
                      Terms of Service
                    </a>
                    .
                  </label>
                </div>

                <Button className="w-full bg-ashoka-blue-600 hover:bg-ashoka-blue-700 py-6 text-lg">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule My Demo
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  You'll receive a calendar invite with demo details within 2 hours during business days.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* What to Expect */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">What to Expect</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Here's what happens during your personalized TaksilaSys demo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-ashoka-blue-600" />
                </div>
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-4">
                  Needs Assessment (5 min)
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We'll start by understanding your institution's specific needs, current challenges, and goals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-leaf-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Play className="w-8 h-8 text-leaf-gold-600" />
                </div>
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-4">
                  Live Demo (30-50 min)
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Interactive walkthrough of TaksilaSys features most relevant to your institution type and needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/80 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-royal-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-royal-indigo-600" />
                </div>
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-4">Next Steps (10 min)</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Discussion of pricing, implementation timeline, and how to get started with your free trial.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">
            Ready to See TaksilaSys Transform Your Institution?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join thousands of educational institutions that have already discovered the power of TaksilaSys. Book your
            demo today and see the difference for yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
              <Calendar className="w-5 h-5 mr-2" />
              Book Demo Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Video Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
