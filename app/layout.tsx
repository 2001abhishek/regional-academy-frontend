import type React from "react"
import type { Metadata } from "next"
import { Exo, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { TopBar } from "@/components/layout/top-bar"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CareerAssistant } from "@/components/career-assistant"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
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
        <body className={`${exo.variable} ${poppins.variable} font-sans antialiased`}>
          <TopBar />
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <CareerAssistant />
          <Analytics />
          <Toaster />
        </body>
      </html>
    </ThemeProvider>
  )
}

