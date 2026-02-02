import type React from "react"
import type { Metadata } from "next"
import { Exo, Poppins, Dancing_Script } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AnnouncementBar } from "@/components/layout/announcement-bar"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FloatingButton } from "@/components/floating-button"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
import { LaunchGate } from "@/components/LaunchGate"

import { ThemeProvider } from "@/contexts/theme-context"

const exo = Exo({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-exo',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Regional Academy - Your Gateway to Top Colleges",
  description: "Career counseling and admission guidance for top colleges in India & Abroad",
  icons: {
    icon: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ThemeProvider>
      <html lang="en">
        <body className={`${exo.variable} ${poppins.variable} ${dancingScript.variable} font-sans antialiased`}>
          <LaunchGate targetDateStr={process.env.NEXT_PUBLIC_SITE_LIVE_AT} />
          <AnnouncementBar />
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <FloatingButton />
          <Analytics />
          <Toaster />
        </body>
      </html>
    </ThemeProvider>
  )
}

