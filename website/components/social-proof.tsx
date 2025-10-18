import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Quote, TrendingUp, Users } from "lucide-react"

const testimonials = [
  {
    quote:
      "TaksilaSys transformed our 2000-student campus operations. Attendance tracking went from chaos to clockwork, and parents love the real-time updates.",
    author: "Dr. Priya Sharma",
    role: "Principal",
    institution: "Delhi Public School, Gurgaon",
    metrics: { students: "2000+", efficiency: "85%", satisfaction: "4.9/5" },
  },
  {
    quote:
      "The fee management module alone saved us 40 hours per month. Integration with our existing systems was seamless, and the support team is exceptional.",
    author: "Rajesh Kumar",
    role: "Director",
    institution: "Aakash Institute, Mumbai",
    metrics: { timeSaved: "40hrs/mo", revenue: "₹2.5Cr", automation: "95%" },
  },
  {
    quote:
      "From enrollment to graduation, TaksilaSys handles everything. The analytics dashboard gives us insights we never had before about student performance.",
    author: "Sister Mary Joseph",
    role: "Administrator",
    institution: "St. Xavier's School, Kolkata",
    metrics: { insights: "360°", performance: "+25%", retention: "98%" },
  },
]

const logos = [
  "Delhi Public School",
  "Aakash Institute",
  "St. Xavier's",
  "FIITJEE",
  "Vidyamandir Classes",
  "Allen Career Institute",
  "Resonance",
  "BYJU'S Classes",
]

export function SocialProof() {
  return (
    <section className="py-24 bg-sandstone/5">
      <div className="container mx-auto px-4">
        {/* Trust Row */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="border-leaf-gold text-leaf-gold mb-4">
            Trusted by Leading Institutions
          </Badge>
          <h2 className="font-plus-jakarta font-bold text-4xl text-royal-indigo mb-8">
            Join 500+ Schools & Coaching Centers
          </h2>

          {/* Logo Wall */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60 mb-12">
            {logos.map((logo, index) => (
              <div key={index} className="text-center">
                <div className="h-12 bg-muted-foreground/10 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-sm font-medium text-muted-foreground">{logo}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Key Stats */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-ashoka-blue mb-2">99.95%</div>
              <div className="text-sm text-muted-foreground">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-leaf-gold mb-2">1M+</div>
              <div className="text-sm text-muted-foreground">Student Records</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-royal-indigo mb-2">30+</div>
              <div className="text-sm text-muted-foreground">Integrations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ashoka-blue mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Countries</div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-sandstone/20 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-leaf-gold text-leaf-gold" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-ashoka-blue/20 mb-4" />

                <blockquote className="text-muted-foreground leading-relaxed mb-6">"{testimonial.quote}"</blockquote>

                <div className="border-t pt-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-ashoka-blue/10 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-ashoka-blue" />
                    </div>
                    <div>
                      <div className="font-semibold text-royal-indigo">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      <div className="text-sm text-ashoka-blue">{testimonial.institution}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    {Object.entries(testimonial.metrics).map(([key, value]) => (
                      <div key={key} className="bg-sandstone/10 rounded-lg p-2">
                        <div className="text-sm font-semibold text-royal-indigo">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Case Study CTA */}
        <div className="text-center">
          <Card className="border-leaf-gold/30 bg-gradient-to-r from-leaf-gold/5 to-ashoka-blue/5">
            <CardContent className="p-8">
              <TrendingUp className="w-12 h-12 text-leaf-gold mx-auto mb-4" />
              <h3 className="font-plus-jakarta font-bold text-2xl text-royal-indigo mb-4">
                See How Schools Achieve 40% Operational Efficiency
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Download our comprehensive case studies and see real metrics from institutions that transformed their
                operations with TaksilaSys.
              </p>
              <Button className="bg-leaf-gold hover:bg-leaf-gold/90 text-white">Download Case Studies</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
