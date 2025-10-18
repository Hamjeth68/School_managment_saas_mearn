import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Star, Users, Globe, Shield, TrendingUp, CheckCircle } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center ashoka-pattern overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-ivory-50 via-sandstone-50/30 to-ivory-50" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-leaf-gold-200/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-ashoka-blue-200/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <Badge
                variant="outline"
                className="border-leaf-gold-500 text-leaf-gold-600 bg-leaf-gold-50/50 backdrop-blur-sm"
              >
                ✨ Trusted by 500+ Educational Institutions
              </Badge>

              <h1 className="font-plus-jakarta font-bold text-5xl lg:text-7xl leading-tight">
                <span className="text-royal-indigo-800">Govern Your Campus with </span>
                <span className="gradient-text">Precision</span>
              </h1>

              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
                TaksilaSys brings Mauryan-grade discipline to modern school operations—attendance, fees, learning, and
                analytics in one command center.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-ashoka-blue-600 hover:bg-ashoka-blue-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <Link href="/trial">
                  Start Free Trial
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-leaf-gold-500 text-leaf-gold-600 hover:bg-leaf-gold-500 hover:text-white px-8 py-6 text-lg bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <Link href="/demo">
                  <Play className="w-5 h-5 mr-2" />
                  Book Live Demo
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                <div className="flex -space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-leaf-gold-500 text-leaf-gold-500" />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-royal-indigo-800">4.9/5</div>
                  <div className="text-xs text-muted-foreground">Rating</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                <Users className="w-6 h-6 text-ashoka-blue-600" />
                <div>
                  <div className="text-sm font-semibold text-royal-indigo-800">1M+</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                <Shield className="w-6 h-6 text-leaf-gold-600" />
                <div>
                  <div className="text-sm font-semibold text-royal-indigo-800">99.95%</div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                <Globe className="w-6 h-6 text-royal-indigo-600" />
                <div>
                  <div className="text-sm font-semibold text-royal-indigo-800">30+</div>
                  <div className="text-xs text-muted-foreground">Integrations</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Product UI Mock */}
          <div className="relative animate-fade-in delay-300">
            <div className="relative bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Mock Dashboard Header */}
              <div className="bg-gradient-to-r from-royal-indigo-600 to-ashoka-blue-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                      <div className="w-5 h-5 border-2 border-white rounded-full" />
                    </div>
                    <div>
                      <div className="font-plus-jakarta font-bold text-lg">TaksilaSys Dashboard</div>
                      <div className="text-sm opacity-80">Takshashila to TaksilaSys</div>
                    </div>
                  </div>
                  <Badge className="bg-leaf-gold-500 text-royal-indigo-800 font-semibold">Live</Badge>
                </div>
              </div>

              {/* Mock Dashboard Content */}
              <div className="p-8 space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-ashoka-blue-50 to-ashoka-blue-100 p-6 rounded-2xl border border-ashoka-blue-200/50">
                    <div className="flex items-center justify-between mb-3">
                      <TrendingUp className="w-6 h-6 text-ashoka-blue-600" />
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="text-3xl font-bold text-ashoka-blue-700 mb-1">98.5%</div>
                    <div className="text-sm text-ashoka-blue-600 font-medium">Attendance Rate</div>
                  </div>
                  <div className="bg-gradient-to-br from-leaf-gold-50 to-leaf-gold-100 p-6 rounded-2xl border border-leaf-gold-200/50">
                    <div className="flex items-center justify-between mb-3">
                      <TrendingUp className="w-6 h-6 text-leaf-gold-600" />
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="text-3xl font-bold text-leaf-gold-700 mb-1">₹2.4L</div>
                    <div className="text-sm text-leaf-gold-600 font-medium">Fees Collected</div>
                  </div>
                </div>

                {/* Mock Chart */}
                <div className="bg-gradient-to-r from-sandstone-50 to-ivory-100 rounded-2xl p-6 border border-sandstone-200/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-royal-indigo-800">Weekly Performance</h3>
                    <Badge variant="outline" className="text-xs">
                      This Week
                    </Badge>
                  </div>
                  <div className="h-32 flex items-end justify-between gap-2">
                    {[65, 80, 45, 90, 75, 95, 85].map((height, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-t from-ashoka-blue-500 to-ashoka-blue-400 rounded-t-lg flex-1 transition-all duration-500 hover:from-leaf-gold-500 hover:to-leaf-gold-400 cursor-pointer"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Mock Activity Feed */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-royal-indigo-800">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-sandstone-50/50 transition-colors cursor-pointer">
                      <div className="w-3 h-3 bg-leaf-gold-500 rounded-full animate-pulse" />
                      <span className="text-sm text-muted-foreground flex-1">New student enrollment: Class 10-A</span>
                      <span className="text-xs text-muted-foreground">2m ago</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-sandstone-50/50 transition-colors cursor-pointer">
                      <div className="w-3 h-3 bg-ashoka-blue-500 rounded-full" />
                      <span className="text-sm text-muted-foreground flex-1">Fee payment received: ₹15,000</span>
                      <span className="text-xs text-muted-foreground">5m ago</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-sandstone-50/50 transition-colors cursor-pointer">
                      <div className="w-3 h-3 bg-royal-indigo-500 rounded-full" />
                      <span className="text-sm text-muted-foreground flex-1">Exam results published: Mathematics</span>
                      <span className="text-xs text-muted-foreground">12m ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-leaf-gold-500 to-leaf-gold-400 text-white p-4 rounded-2xl shadow-xl animate-bounce">
              <div className="text-sm font-semibold">Real-time</div>
              <div className="text-xs opacity-90">Updates</div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-ashoka-blue-500 to-ashoka-blue-400 text-white p-4 rounded-2xl shadow-xl animate-bounce delay-500">
              <div className="text-sm font-semibold">Secure</div>
              <div className="text-xs opacity-90">& Compliant</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
