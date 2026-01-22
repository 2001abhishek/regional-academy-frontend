import type { Metadata } from "next"
import { Poppins, Exo } from "next/font/google"
import "./globals.css"
import { TopBar } from "@/components/layout/top-bar"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CareerAssistant } from "@/components/career-assistant"
import { ThemeProvider } from "@/contexts/theme-context"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-exo",
})

export const metadata: Metadata = {
  title: "Regional Academy - Your Gateway to Top Colleges",
  description: "Find and compare top colleges in India and abroad",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${exo.variable} font-poppins antialiased`}>
        <ThemeProvider>
          <TopBar />
          <Header />
          {children}
          <Footer />
          <CareerAssistant />
        </ThemeProvider>
      </body>
    </html>
  )
}
