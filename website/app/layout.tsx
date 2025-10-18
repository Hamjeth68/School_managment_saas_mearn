import type React from "react"
import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnnouncementBar } from "@/components/announcement-bar"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
})

export const metadata: Metadata = {
  title: "TaksilaSys - Govern Your Campus with Precision | School Management SaaS",
  description:
    "From ancient wisdom to modern efficiency — unify attendance, fees, learning, and analytics in one powerful platform. Mauryan-grade discipline for modern school operations.",
  keywords: "school management system, ERP, attendance, fees, LMS, education technology",
  openGraph: {
    title: "TaksilaSys - School Management SaaS",
    description: "Govern Your Campus with Precision - Complete school management solution",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-inter antialiased bg-ivory text-charcoal">
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
