import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Regional Academy - Your Gateway to Top Colleges",
  description: "Premier career counseling & admission guidance for Engineering, Medical, Management & Law colleges in India & Abroad. Your gateway to top institutions.",
  alternates: {
    canonical: "https://regionalacademy.co.in/home",
  },
}

export default function RootPage() {
  // Redirect to home page
  redirect("/home")
}
