import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, BookOpen, MessageSquare, Bus, BarChart3, Fingerprint } from "lucide-react"

const pillars = [
  {
    icon: Fingerprint,
    title: "Attendance & RFID",
    description: "Biometric, face recognition, RFID cards, and automated late rules with real-time tracking.",
    features: ["Biometric Integration", "Face Recognition", "RFID Cards", "Late Rules Engine"],
  },
  {
    icon: CreditCard,
    title: "Fees & Billing",
    description: "Complete fee management with invoicing, payment gateways, and automated reminders.",
    features: ["Online Payments", "Invoice Generation", "Payment Reminders", "Fee Structure Management"],
  },
  {
    icon: BookOpen,
    title: "LMS & Exams",
    description: "Comprehensive learning management with content delivery, assignments, and grading.",
    features: ["Content Management", "Online Exams", "Assignment Tracking", "Grade Book"],
  },
  {
    icon: MessageSquare,
    title: "Parent Communication",
    description: "Multi-channel communication via SMS, email, WhatsApp, and in-app notifications.",
    features: ["SMS Integration", "Email Campaigns", "WhatsApp API", "Push Notifications"],
  },
  {
    icon: Bus,
    title: "Transport & GPS",
    description: "Live bus tracking, route optimization, and parent notifications for student safety.",
    features: ["Live GPS Tracking", "Route Management", "Safety Alerts", "Driver Management"],
  },
  {
    icon: BarChart3,
    title: "Analytics & KPIs",
    description: "Role-based dashboards with insights, trends analysis, and performance metrics.",
    features: ["Custom Dashboards", "Performance Analytics", "Trend Analysis", "Report Generation"],
  },
]

export function ValuePillars() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo mb-4">
            Everything Your Institution Needs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From ancient wisdom to modern efficiency — comprehensive tools that bring Mauryan-grade discipline to every
            aspect of school management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-sandstone/20 hover:border-leaf-gold/30"
            >
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-ashoka-blue/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-ashoka-blue group-hover:text-white transition-colors">
                    <pillar.icon className="w-6 h-6 text-ashoka-blue group-hover:text-white" />
                  </div>
                  <h3 className="font-plus-jakarta font-bold text-xl text-royal-indigo mb-3">{pillar.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>
                </div>

                <div className="space-y-2">
                  {pillar.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-leaf-gold rounded-full" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-royal-indigo to-ashoka-blue rounded-2xl p-8 text-white">
            <h3 className="font-plus-jakarta font-bold text-2xl mb-4">Ready to Transform Your Institution?</h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Join 500+ schools and coaching centers that trust TaksilaSys for their complete management needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-royal-indigo px-8 py-3 rounded-xl font-semibold hover:bg-sandstone transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-royal-indigo transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
