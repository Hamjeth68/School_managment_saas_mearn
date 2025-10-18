import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle, Clock, Shield, Users, Zap, Star, Phone, Mail, ArrowRight, Gift } from "lucide-react"

const trialFeatures = [
  {
    icon: CheckCircle,
    title: "Full Platform Access",
    description: "Complete access to all TaksilaSys modules and features for 30 days",
  },
  {
    icon: Users,
    title: "Up to 100 Student Records",
    description: "Test with real data using up to 100 student profiles",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Full security features including data encryption and backups",
  },
  {
    icon: Phone,
    title: "Priority Support",
    description: "Direct access to our support team via phone, email, and chat",
  },
  {
    icon: Zap,
    title: "All Integrations",
    description: "Test integrations with payment gateways, biometric devices, and more",
  },
  {
    icon: Star,
    title: "Personal Onboarding",
    description: "Dedicated onboarding specialist to help you get started",
  },
]

const steps = [
  {
    step: "1",
    title: "Sign Up",
    description: "Create your account in under 2 minutes",
    time: "2 min",
  },
  {
    step: "2",
    title: "Setup",
    description: "Our team helps you configure the platform",
    time: "1 day",
  },
  {
    step: "3",
    title: "Import Data",
    description: "Upload your existing student and staff data",
    time: "1 day",
  },
  {
    step: "4",
    title: "Go Live",
    description: "Start using TaksilaSys with your institution",
    time: "Day 3",
  },
]

const testimonials = [
  {
    quote: "The 30-day trial gave us complete confidence. We saw immediate improvements in our operations.",
    author: "Dr. Priya Sharma",
    role: "Principal, DPS Gurgaon",
    rating: 5,
  },
  {
    quote: "No hidden costs, no surprises. The trial was exactly what we needed to make our decision.",
    author: "Rajesh Kumar",
    role: "Director, Aakash Institute",
    rating: 5,
  },
]

export default function TrialPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            30-Day Free Trial
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">
            Try TaksilaSys Risk-Free
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Experience the full power of TaksilaSys with our comprehensive 30-day free trial. No credit card required,
            no hidden fees, and full access to all features.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge className="bg-green-100 text-green-700">
              <Gift className="w-4 h-4 mr-1" />
              No Credit Card Required
            </Badge>
            <Badge className="bg-blue-100 text-blue-700">
              <Clock className="w-4 h-4 mr-1" />
              30 Full Days
            </Badge>
            <Badge className="bg-purple-100 text-purple-700">
              <Shield className="w-4 h-4 mr-1" />
              Cancel Anytime
            </Badge>
            <Badge className="bg-orange-100 text-orange-700">
              <Users className="w-4 h-4 mr-1" />
              Full Support Included
            </Badge>
          </div>

          <div className="bg-gradient-to-r from-leaf-gold-100 to-sandstone-100 rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-4">🎉 Limited Time Offer</h2>
            <p className="text-lg text-royal-indigo-700 mb-4">
              Start your trial now and get <strong>20% off</strong> your first year when you upgrade!
            </p>
            <p className="text-sm text-muted-foreground">Offer valid until March 31, 2024</p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {/* Trial Features */}
          <div className="lg:col-span-1">
            <h2 className="font-plus-jakarta font-bold text-2xl text-royal-indigo-800 mb-6">
              What's Included in Your Trial
            </h2>
            <div className="space-y-6">
              {trialFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-ashoka-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-ashoka-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-royal-indigo-800 mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="mt-12">
              <h3 className="font-semibold text-royal-indigo-800 mb-6">What Our Trial Users Say</h3>
              <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="border-0 bg-white/60 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-leaf-gold-500 text-leaf-gold-500" />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                      <div className="text-xs text-muted-foreground">
                        <strong>{testimonial.author}</strong>
                        <br />
                        {testimonial.role}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sign Up Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <Zap className="w-6 h-6" />
                  Start Your Free Trial
                </CardTitle>
                <p className="text-muted-foreground">
                  Get started in minutes. No credit card required, cancel anytime.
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

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Password *</label>
                  <Input type="password" placeholder="Create a secure password" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Must be at least 8 characters with uppercase, lowercase, and numbers
                  </p>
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

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Country *</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="india">India</SelectItem>
                          <SelectItem value="usa">United States</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="canada">Canada</SelectItem>
                          <SelectItem value="australia">Australia</SelectItem>
                          <SelectItem value="singapore">Singapore</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Time Zone</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your timezone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ist">IST (UTC+5:30)</SelectItem>
                          <SelectItem value="est">EST (UTC-5)</SelectItem>
                          <SelectItem value="pst">PST (UTC-8)</SelectItem>
                          <SelectItem value="gmt">GMT (UTC+0)</SelectItem>
                          <SelectItem value="aest">AEST (UTC+10)</SelectItem>
                          <SelectItem value="sgt">SGT (UTC+8)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-royal-indigo-800 mb-4">Trial Preferences</h3>
                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-3 block">
                      Which features are you most interested in? (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        "Attendance Management",
                        "Fee Management",
                        "LMS & Exams",
                        "Parent Communication",
                        "Transport & GPS",
                        "Analytics & Reports",
                        "Mobile Apps",
                        "Integrations",
                        "Multi-campus Management",
                      ].map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Checkbox id={`feature-${index}`} />
                          <label htmlFor={`feature-${index}`} className="text-sm text-muted-foreground">
                            {feature}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Terms and Marketing */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox id="terms" />
                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                      I agree to the{" "}
                      <a href="/terms" className="text-ashoka-blue-600 hover:underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="/privacy" className="text-ashoka-blue-600 hover:underline">
                        Privacy Policy
                      </a>
                      . *
                    </label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox id="marketing" />
                    <label htmlFor="marketing" className="text-sm text-muted-foreground">
                      I would like to receive product updates, educational content, and promotional emails from
                      TaksilaSys. (You can unsubscribe at any time)
                    </label>
                  </div>
                </div>

                <Button className="w-full bg-ashoka-blue-600 hover:bg-ashoka-blue-700 py-6 text-lg">
                  <Zap className="w-5 h-5 mr-2" />
                  Start My Free Trial
                </Button>

                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Your trial starts immediately. No credit card required.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Need help getting started?{" "}
                    <a href="/contact" className="text-ashoka-blue-600 hover:underline">
                      Contact our team
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get up and running with TaksilaSys in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-ashoka-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-3">{step.title}</h3>
                <p className="text-muted-foreground mb-2">{step.description}</p>
                <Badge variant="outline" className="text-xs">
                  {step.time}
                </Badge>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Promise */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">
              We're Here to Help You Succeed
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Your trial comes with dedicated support to ensure you get the most out of TaksilaSys
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Phone className="w-12 h-12 text-ashoka-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-royal-indigo-800 mb-2">Personal Onboarding</h3>
                  <p className="text-sm text-muted-foreground">
                    Dedicated onboarding specialist to help you set up and configure TaksilaSys
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Mail className="w-12 h-12 text-leaf-gold-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-royal-indigo-800 mb-2">Priority Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Direct access to our support team via phone, email, and live chat
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Users className="w-12 h-12 text-royal-indigo-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-royal-indigo-800 mb-2">Training Resources</h3>
                  <p className="text-sm text-muted-foreground">
                    Access to video tutorials, documentation, and best practices guides
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Ready to Transform Your Institution?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join thousands of schools and coaching centers that have already discovered the power of TaksilaSys. Start
            your free trial today and see the difference for yourself.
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
              Questions? Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
