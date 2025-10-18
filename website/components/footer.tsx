"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Shield,
  Award,
  Globe,
  ChevronDown,
  ChevronUp,
  Send,
} from "lucide-react";

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter submission
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-gradient-to-br from-royal-indigo via-royal-indigo to-ashoka-blue text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-5 gap-8 xl:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-leaf-gold to-sandstone rounded-xl flex items-center justify-center shadow-lg">
                    <div className="w-5 h-5 border-2 border-white rounded-full" />
                  </div>
                  <div>
                    <div className="font-plus-jakarta font-bold text-2xl">
                      TaksilaSys
                    </div>
                    <div className="text-sm text-white/70">
                      Governance for Learning
                    </div>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed text-lg max-w-md">
                  From ancient wisdom to modern efficiency. TaksilaSys brings
                  Mauryan-grade discipline to school management with
                  comprehensive, secure, and scalable solutions.
                </p>
              </div>

              {/* Mission Statement */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="font-semibold text-leaf-gold mb-3 text-lg">
                  Our Mission
                </div>
                <div className="text-white/90 leading-relaxed">
                  "Order. Access. Learning for all." — Democratizing quality
                  education management for institutions worldwide through
                  innovative technology.
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-leaf-gold/20 transition-colors">
                    <Mail className="w-5 h-5 text-leaf-gold" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Email us</div>
                    <div className="font-medium">hello@taksilasys.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-leaf-gold/20 transition-colors">
                    <Phone className="w-5 h-5 text-leaf-gold" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Call us</div>
                    <div className="font-medium">+91 80 4567 8900</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-leaf-gold/20 transition-colors">
                    <MapPin className="w-5 h-5 text-leaf-gold" />
                  </div>
                  <div>
                    <div className="text-sm text-white/70">Visit us</div>
                    <div className="font-medium">Bangalore, India</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-semibold text-xl mb-6 text-leaf-gold">
                Product
              </h4>
              <div className="space-y-3">
                {[
                  { href: "/features", label: "Features" },
                  { href: "/pricing", label: "Pricing" },
                  { href: "/integrations", label: "Integrations" },
                  { href: "/security", label: "Security" },
                  { href: "/api", label: "API & SDK" },
                  { href: "/mobile", label: "Mobile Apps" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-white/80 hover:text-white hover:translate-x-1 transition-all duration-200 py-1"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Solutions Links */}
            <div>
              <h4 className="font-semibold text-xl mb-6 text-leaf-gold">
                Solutions
              </h4>
              <div className="space-y-3">
                {[
                  { href: "/solutions/schools", label: "For Schools" },
                  {
                    href: "/solutions/coaching",
                    label: "For Coaching Centers",
                  },
                  { href: "/solutions/colleges", label: "For Colleges" },
                  { href: "/solutions/teachers", label: "For Teachers" },
                  { href: "/solutions/parents", label: "For Parents" },
                  { href: "/case-studies", label: "Case Studies" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-white/80 hover:text-white hover:translate-x-1 transition-all duration-200 py-1"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources & Newsletter */}
            <div>
              <h4 className="font-semibold text-xl mb-6 text-leaf-gold">
                Resources
              </h4>
              <div className="space-y-3 mb-8">
                {[
                  { href: "/docs", label: "Documentation" },
                  { href: "/help", label: "Help Center" },
                  { href: "/blog", label: "Blog" },
                  { href: "/webinars", label: "Webinars" },
                  { href: "/community", label: "Community" },
                  { href: "/status", label: "System Status" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-white/80 hover:text-white hover:translate-x-1 transition-all duration-200 py-1"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Newsletter */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h5 className="font-semibold mb-3 text-lg">Stay Updated</h5>
                <p className="text-sm text-white/80 mb-4">
                  Get the latest EdTech insights and product updates delivered
                  to your inbox.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60 focus:border-leaf-gold"
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-leaf-gold to-sandstone hover:from-leaf-gold/90 hover:to-sandstone/90 text-royal-indigo font-semibold"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Subscribe
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden space-y-8">
            {/* Company Info Mobile */}
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-leaf-gold to-sandstone rounded-xl flex items-center justify-center shadow-lg">
                  <div className="w-5 h-5 border-2 border-white rounded-full" />
                </div>
                <div>
                  <div className="font-plus-jakarta font-bold text-xl">
                    TaksilaSys
                  </div>
                  <div className="text-sm text-white/70">
                    Governance for Learning
                  </div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed">
                From ancient wisdom to modern efficiency. TaksilaSys brings
                comprehensive education management solutions.
              </p>
            </div>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* Product Section */}
              <div className="border-b border-white/20 pb-4">
                <button
                  onClick={() => toggleSection("product")}
                  className="flex items-center justify-between w-full py-3 text-left"
                >
                  <h4 className="font-semibold text-lg text-leaf-gold">
                    Product
                  </h4>
                  {openSection === "product" ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
                {openSection === "product" && (
                  <div className="space-y-3 pt-3">
                    {[
                      { href: "/features", label: "Features" },
                      { href: "/pricing", label: "Pricing" },
                      { href: "/integrations", label: "Integrations" },
                      { href: "/security", label: "Security" },
                      { href: "/api", label: "API & SDK" },
                      { href: "/mobile", label: "Mobile Apps" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block text-white/80 hover:text-white py-2 pl-4 border-l-2 border-transparent hover:border-leaf-gold transition-all"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Solutions Section */}
              <div className="border-b border-white/20 pb-4">
                <button
                  onClick={() => toggleSection("solutions")}
                  className="flex items-center justify-between w-full py-3 text-left"
                >
                  <h4 className="font-semibold text-lg text-leaf-gold">
                    Solutions
                  </h4>
                  {openSection === "solutions" ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
                {openSection === "solutions" && (
                  <div className="space-y-3 pt-3">
                    {[
                      { href: "/solutions/schools", label: "For Schools" },
                      {
                        href: "/solutions/coaching",
                        label: "For Coaching Centers",
                      },
                      { href: "/solutions/colleges", label: "For Colleges" },
                      { href: "/solutions/teachers", label: "For Teachers" },
                      { href: "/solutions/parents", label: "For Parents" },
                      { href: "/case-studies", label: "Case Studies" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block text-white/80 hover:text-white py-2 pl-4 border-l-2 border-transparent hover:border-leaf-gold transition-all"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Resources Section */}
              <div className="border-b border-white/20 pb-4">
                <button
                  onClick={() => toggleSection("resources")}
                  className="flex items-center justify-between w-full py-3 text-left"
                >
                  <h4 className="font-semibold text-lg text-leaf-gold">
                    Resources
                  </h4>
                  {openSection === "resources" ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
                {openSection === "resources" && (
                  <div className="space-y-3 pt-3">
                    {[
                      { href: "/docs", label: "Documentation" },
                      { href: "/help", label: "Help Center" },
                      { href: "/blog", label: "Blog" },
                      { href: "/webinars", label: "Webinars" },
                      { href: "/community", label: "Community" },
                      { href: "/status", label: "System Status" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block text-white/80 hover:text-white py-2 pl-4 border-l-2 border-transparent hover:border-leaf-gold transition-all"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Newsletter Mobile */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h5 className="font-semibold mb-3 text-lg text-center">
                Stay Updated
              </h5>
              <p className="text-sm text-white/80 mb-4 text-center">
                Get EdTech insights and updates.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/30 text-white placeholder:text-white/60 focus:border-leaf-gold"
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-leaf-gold to-sandstone hover:from-leaf-gold/90 hover:to-sandstone/90 text-royal-indigo font-semibold"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Subscribe
                </Button>
              </form>
            </div>

            {/* Contact Info Mobile */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-5 h-5 text-leaf-gold" />
                <span className="text-sm">hello@taksilasys.com</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Phone className="w-5 h-5 text-leaf-gold" />
                <span className="text-sm">+91 80 4567 8900</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPin className="w-5 h-5 text-leaf-gold" />
                <span className="text-sm">Bangalore, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance & Security Badges */}
        <div className="border-t border-white/20 py-8">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-8">
            {[
              { icon: Shield, text: "ISO 27001 Certified" },
              { icon: Award, text: "GDPR Compliant" },
              { icon: Globe, text: "FERPA Aligned" },
              { icon: Shield, text: "SOC 2 Type II" },
            ].map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2"
              >
                <badge.icon className="w-4 h-4 text-leaf-gold" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6 text-sm text-white/80">
              <span className="font-medium">
                © 2024 TaksilaSys. All rights reserved.
              </span>
              <div className="flex items-center gap-4">
                <Link
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/cookies"
                  className="hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-leaf-gold/20 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
