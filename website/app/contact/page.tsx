import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, MessageSquare, Calendar, Users, Globe, Headphones, FileText, Video } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help via email with detailed responses",
    contact: "support@taksilasys.com",
    responseTime: "Within 4 hours",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with our support team",
    contact: "+91 80 4567 8900",
    responseTime: "Mon-Fri, 9 AM - 6 PM IST",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Instant help through our chat widget",
    contact: "Available on website",
    responseTime: "Real-time during business hours",
  },
  {
    icon: Calendar,
    title: "Schedule Demo",
    description: "Book a personalized product demonstration",
    contact: "calendly.com/taksilasys",
    responseTime: "Same day scheduling",
  },
]

const offices = [
  {
    city: "Bangalore",
    country: "India",
    address: "Koramangala, Bangalore 560034, Karnataka, India",
    phone: "+91 80 4567 8900",
    email: "bangalore@taksilasys.com",
    isHeadquarters: true,
  },
  {
    city: "Mumbai",
    country: "India",
    address: "Bandra Kurla Complex, Mumbai 400051, Maharashtra, India",
    phone: "+91 22 4567 8900",
    email: "mumbai@taksilasys.com",
    isHeadquarters: false,
  },
  {
    city: "Singapore",
    country: "Singapore",
    address: "Marina Bay Financial Centre, Singapore 018989",
    phone: "+65 6789 0123",
    email: "singapore@taksilasys.com",
    isHeadquarters: false,
  },
]

const supportChannels = [
  {
    icon: FileText,
    title: "Help Center",
    description: "Browse our comprehensive knowledge base",
    link: "/help",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    description: "Step-by-step video guides and tutorials",
    link: "/tutorials",
  },
  {
    icon: Users,
    title: "Community Forum",
    description: "Connect with other TaksilaSys users",
    link: "/community",
  },
  {
    icon: Globe,
    title: "System Status",
    description: "Check real-time system status and uptime",
    link: "/status",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="py-24 ashoka-pattern bg-gradient-to-br from-ivory-50 to-sandstone-50">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="border-leaf-gold-500 text-leaf-gold-600 mb-4">
            Get in Touch
          </Badge>
          <h1 className="font-plus-jakarta font-bold text-5xl lg:text-6xl gradient-text mb-6">We're Here to Help</h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Whether you need support, want to schedule a demo, or have questions about TaksilaSys, our team is ready to
            assist you. Choose the best way to reach us.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-16">
            {contactMethods.map((method, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm text-center"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-ashoka-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <method.icon className="w-8 h-8 text-ashoka-blue-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-4">{method.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{method.description}</p>
                  <p className="font-semibold text-ashoka-blue-600 mb-2">{method.contact}</p>
                  <p className="text-sm text-muted-foreground">{method.responseTime}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Demo Booking */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Form */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <Mail className="w-6 h-6" />
                  Send us a Message
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 4 hours during business days.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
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

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Email Address *</label>
                  <Input type="email" placeholder="Enter your email address" />
                </div>

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Phone Number</label>
                  <Input type="tel" placeholder="Enter your phone number" />
                </div>

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Institution Name</label>
                  <Input placeholder="Enter your institution name" />
                </div>

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Institution Type</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select institution type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="school">K-12 School</SelectItem>
                      <SelectItem value="coaching">Coaching Center</SelectItem>
                      <SelectItem value="college">College/University</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Number of Students</label>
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

                <div>
                  <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Message *</label>
                  <Textarea
                    placeholder="Tell us about your requirements, questions, or how we can help you..."
                    rows={4}
                  />
                </div>

                <Button className="w-full bg-ashoka-blue-600 hover:bg-ashoka-blue-700 py-6">Send Message</Button>
              </CardContent>
            </Card>

            {/* Demo Booking */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-plus-jakarta text-royal-indigo-800 flex items-center gap-3">
                  <Video className="w-6 h-6" />
                  Book a Live Demo
                </CardTitle>
                <p className="text-muted-foreground">
                  See TaksilaSys in action with a personalized demonstration tailored to your institution's needs.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-r from-leaf-gold-50 to-sandstone-50 rounded-xl p-6">
                  <h3 className="font-semibold text-royal-indigo-800 mb-4">What you'll see in the demo:</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Complete platform walkthrough</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Features relevant to your institution type</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        Integration possibilities with your current systems
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Pricing and implementation timeline</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-leaf-gold-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Q&A session with our product experts</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Preferred Demo Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select demo type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Overview (30 min)</SelectItem>
                        <SelectItem value="detailed">Detailed Walkthrough (60 min)</SelectItem>
                        <SelectItem value="technical">Technical Deep Dive (90 min)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-royal-indigo-700 mb-2 block">Preferred Time</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (9 AM - 12 PM IST)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (12 PM - 4 PM IST)</SelectItem>
                        <SelectItem value="evening">Evening (4 PM - 7 PM IST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button className="w-full bg-leaf-gold-600 hover:bg-leaf-gold-700 py-6">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Demo Now
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  You'll receive a calendar invite with demo details within 2 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Our Global Offices</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Visit us at our offices worldwide or reach out to your local team
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {offices.map((office, index) => (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm ${office.isHeadquarters ? "ring-2 ring-leaf-gold-200" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800">{office.city}</h3>
                    {office.isHeadquarters && (
                      <Badge className="bg-leaf-gold-100 text-leaf-gold-700 text-xs">Headquarters</Badge>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-ashoka-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-ashoka-blue-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-ashoka-blue-600 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{office.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Resources */}
      <section className="py-20 bg-gradient-to-r from-sandstone-50 to-ivory-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo-800 mb-6">Self-Service Resources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Find answers quickly with our comprehensive support resources
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {supportChannels.map((channel, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm text-center"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-royal-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <channel.icon className="w-8 h-8 text-royal-indigo-600" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo-800 mb-4">{channel.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{channel.description}</p>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-royal-indigo-50 group-hover:border-royal-indigo-200 bg-transparent"
                  >
                    Access Resource
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-20 bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Headphones className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-plus-jakarta font-bold text-4xl text-white mb-6">Need Urgent Support?</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              For critical issues affecting your institution's operations, our emergency support team is available 24/7
              for Enterprise customers. Priority support ensures minimal downtime and quick resolution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-royal-indigo-600 hover:bg-ivory-100 px-8 py-6">
                <Phone className="w-5 h-5 mr-2" />
                Emergency Hotline
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-royal-indigo-600 px-8 py-6 bg-transparent"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Priority Chat
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
