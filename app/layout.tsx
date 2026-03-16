import type React from "react"
import type { Metadata } from "next"
import { Exo, Poppins, Dancing_Script, Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AnnouncementBar } from "@/components/layout/announcement-bar"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FloatingButton } from "@/components/floating-button"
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

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://regionalacademy.co.in'),
  title: {
    default: "Regional Academy - Your Gateway to Top Colleges",
    template: "%s | Regional Academy"
  },
  description: "Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad. Your gateway to top institutions.",
  keywords: ["Regional Academy", "Career Counseling", "College Admission", "Engineering Admission", "Medical Admission", "Study Abroad", "Education Consultants", "Direct Admission"],
  authors: [{ name: "Regional Academy Team" }],
  creator: "Regional Academy",
  publisher: "Regional Academy",
  manifest: '/manifest.json',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: 'cover',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Regional Academy',
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
    url: true,
    date: true,
  },
  icons: {
    icon: '/favicon.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: "Regional Academy - Your Gateway to Top Colleges",
    description: "Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad. Your gateway to top institutions.",
    url: 'https://regionalacademy.co.in',
    siteName: 'Regional Academy',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: "Regional Academy - Gateway to Success",
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Regional Academy - Your Gateway to Top Colleges",
    description: "Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad.",
    images: ['/opengraph-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'Regional Academy',
    'theme-color': '#1f2937',
    'msapplication-config': '/browserconfig.xml',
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
        <body className={`${exo.variable} ${poppins.variable} ${dancingScript.variable} ${montserrat.variable} font-sans antialiased`}>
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

