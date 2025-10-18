import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"
import { BackendAuthProvider } from "@/lib/backend-auth-context"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TaksilaSys Admin - Super Admin Command Center",
  description: "Multi-tenant School SaaS Administration Dashboard",
  keywords: ["education", "school management", "admin dashboard", "saas"],
  authors: [{ name: "TaksilaSys Team" }],
  creator: "TaksilaSys",
  publisher: "TaksilaSys",
  robots: {
    index: false,
    follow: false,
  },
  generator: 'v0.dev'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="192x192" href="/favicon.svg" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className={inter.className}>
        <Providers>
          <BackendAuthProvider>
            {children}
            <Toaster />
          </BackendAuthProvider>
        </Providers>
      </body>
    </html>
  )
}
