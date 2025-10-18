"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronRight, Phone, Mail } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen])

  const toggleMobileSubmenu = (menu: string) => {
    setOpenMobileSubmenu(openMobileSubmenu === menu ? null : menu)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setOpenMobileSubmenu(null)
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50"
            : "bg-white/80 backdrop-blur-md",
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 z-50" onClick={closeMobileMenu}>
              <div className="w-9 h-9 lg:w-10 lg:h-10 bg-gradient-to-br from-ashoka-blue to-royal-indigo rounded-xl flex items-center justify-center shadow-lg">
                <div className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-white rounded-full" />
              </div>
              <div className="hidden sm:block">
                <div className="font-plus-jakarta font-bold text-xl lg:text-2xl text-royal-indigo">TaksilaSys</div>
                <div className="text-xs lg:text-sm text-muted-foreground -mt-1 hidden lg:block">
                  Governance for Learning
                </div>
              </div>
              <div className="sm:hidden">
                <div className="font-plus-jakarta font-bold text-lg text-royal-indigo">TaksilaSys</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <NavigationMenu className="hidden xl:flex">
              <NavigationMenuList className="space-x-2">
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-11 px-4 text-base font-medium">Features</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[600px] grid-cols-2">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-royal-indigo text-sm uppercase tracking-wide">
                          Core Modules
                        </h4>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/features/attendance"
                            className="block p-3 rounded-lg hover:bg-sandstone/10 transition-colors"
                          >
                            <div className="font-semibold text-gray-900">Attendance & RFID</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Biometric, face recognition, automated late rules
                            </div>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/features/fees"
                            className="block p-3 rounded-lg hover:bg-sandstone/10 transition-colors"
                          >
                            <div className="font-semibold text-gray-900">Fees & Billing</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Smart invoices, payment gateway, reminders
                            </div>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/features/lms"
                            className="block p-3 rounded-lg hover:bg-sandstone/10 transition-colors"
                          >
                            <div className="font-semibold text-gray-900">LMS & Exams</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Content delivery, assignments, AI grading
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-semibold text-royal-indigo text-sm uppercase tracking-wide">
                          Advanced Features
                        </h4>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/features/communication"
                            className="block p-3 rounded-lg hover:bg-sandstone/10 transition-colors"
                          >
                            <div className="font-semibold text-gray-900">Communication Hub</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              SMS, email, WhatsApp, push notifications
                            </div>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/features/transport"
                            className="block p-3 rounded-lg hover:bg-sandstone/10 transition-colors"
                          >
                            <div className="font-semibold text-gray-900">Transport & GPS</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Live tracking, route optimization, safety alerts
                            </div>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link
                            href="/features/analytics"
                            className="block p-3 rounded-lg hover:bg-sandstone/10 transition-colors"
                          >
                            <div className="font-semibold text-gray-900">Analytics & KPIs</div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Real-time dashboards, predictive insights
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-11 px-4 text-base font-medium">Solutions</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[450px]">
                      <NavigationMenuLink asChild>
                        <Link
                          href="/solutions/schools"
                          className="block p-4 rounded-lg hover:bg-sandstone/10 transition-colors"
                        >
                          <div className="font-semibold text-gray-900">For Schools</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            K-12 institutions and private academies
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/solutions/coaching"
                          className="block p-4 rounded-lg hover:bg-sandstone/10 transition-colors"
                        >
                          <div className="font-semibold text-gray-900">For Coaching Centers</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Competitive exam preparation institutes
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/solutions/colleges"
                          className="block p-4 rounded-lg hover:bg-sandstone/10 transition-colors"
                        >
                          <div className="font-semibold text-gray-900">For Colleges</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Higher education and university management
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/pricing" className="h-11 px-4 text-base font-medium inline-flex items-center">
                      Pricing
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/integrations" className="h-11 px-4 text-base font-medium inline-flex items-center">
                      Integrations
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <Button variant="ghost" size="lg" className="text-base font-medium" asChild>
                <Link href="/demo">
                  <Phone className="w-4 h-4 mr-2" />
                  Book Demo
                </Link>
              </Button>
              <Button
                size="lg"
                className="bg-gradient-to-r from-ashoka-blue to-royal-indigo hover:from-ashoka-blue/90 hover:to-royal-indigo/90 text-base font-medium shadow-lg"
                asChild
              >
                <Link href="/trial">Start Free Trial</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="xl:hidden z-50 h-10 w-10 p-0"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-40 xl:hidden" onClick={closeMobileMenu} />}

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-sm bg-white z-40 xl:hidden transform transition-transform duration-300 ease-in-out shadow-2xl",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-ashoka-blue to-royal-indigo rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white rounded-full" />
              </div>
              <div className="font-plus-jakarta font-bold text-lg text-royal-indigo">TaksilaSys</div>
            </div>
          </div>

          {/* Mobile Menu Content */}
          <div className="flex-1 overflow-y-auto py-6">
            <div className="space-y-2 px-6">
              {/* Features Menu */}
              <div>
                <button
                  onClick={() => toggleMobileSubmenu("features")}
                  className="flex items-center justify-between w-full py-3 text-left font-medium text-gray-900 hover:text-royal-indigo transition-colors"
                >
                  Features
                  <ChevronRight
                    className={cn("h-4 w-4 transition-transform", openMobileSubmenu === "features" && "rotate-90")}
                  />
                </button>
                {openMobileSubmenu === "features" && (
                  <div className="ml-4 space-y-2 border-l-2 border-sandstone/30 pl-4">
                    <Link
                      href="/features/attendance"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      Attendance & RFID
                    </Link>
                    <Link
                      href="/features/fees"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      Fees & Billing
                    </Link>
                    <Link
                      href="/features/lms"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      LMS & Exams
                    </Link>
                    <Link
                      href="/features/communication"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      Communication
                    </Link>
                    <Link
                      href="/features/transport"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      Transport & GPS
                    </Link>
                    <Link
                      href="/features/analytics"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      Analytics & KPIs
                    </Link>
                  </div>
                )}
              </div>

              {/* Solutions Menu */}
              <div>
                <button
                  onClick={() => toggleMobileSubmenu("solutions")}
                  className="flex items-center justify-between w-full py-3 text-left font-medium text-gray-900 hover:text-royal-indigo transition-colors"
                >
                  Solutions
                  <ChevronRight
                    className={cn("h-4 w-4 transition-transform", openMobileSubmenu === "solutions" && "rotate-90")}
                  />
                </button>
                {openMobileSubmenu === "solutions" && (
                  <div className="ml-4 space-y-2 border-l-2 border-sandstone/30 pl-4">
                    <Link
                      href="/solutions/schools"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      For Schools
                    </Link>
                    <Link
                      href="/solutions/coaching"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      For Coaching Centers
                    </Link>
                    <Link
                      href="/solutions/colleges"
                      className="block py-2 text-sm text-gray-600 hover:text-royal-indigo transition-colors"
                      onClick={closeMobileMenu}
                    >
                      For Colleges
                    </Link>
                  </div>
                )}
              </div>

              {/* Direct Links */}
              <Link
                href="/pricing"
                className="block py-3 font-medium text-gray-900 hover:text-royal-indigo transition-colors"
                onClick={closeMobileMenu}
              >
                Pricing
              </Link>
              <Link
                href="/integrations"
                className="block py-3 font-medium text-gray-900 hover:text-royal-indigo transition-colors"
                onClick={closeMobileMenu}
              >
                Integrations
              </Link>
              <Link
                href="/about"
                className="block py-3 font-medium text-gray-900 hover:text-royal-indigo transition-colors"
                onClick={closeMobileMenu}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block py-3 font-medium text-gray-900 hover:text-royal-indigo transition-colors"
                onClick={closeMobileMenu}
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Mobile Menu Footer */}
          <div className="border-t p-6 space-y-4">
            <Button variant="outline" className="w-full justify-center bg-transparent" asChild>
              <Link href="/demo" onClick={closeMobileMenu}>
                <Phone className="w-4 h-4 mr-2" />
                Book Live Demo
              </Link>
            </Button>
            <Button
              className="w-full bg-gradient-to-r from-ashoka-blue to-royal-indigo hover:from-ashoka-blue/90 hover:to-royal-indigo/90"
              asChild
            >
              <Link href="/trial" onClick={closeMobileMenu}>
                Start Free Trial
              </Link>
            </Button>

            {/* Contact Info */}
            <div className="pt-4 space-y-2 text-center">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>hello@taksilasys.com</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>+91 80 4567 8900</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
