"use client"

import Link from "next/link"
import { Megaphone } from "lucide-react"
import { EnquiryForm } from "@/components/enquiry-form"
const announcements = [
  {
    text: "JEE Main 2026 Session 2 Registration LIVE • Apply Now",
    href: "/news/jee-main-2026",
  },
  {
    text: "Admissions Open for 2026 • Apply Early & Get Priority Counselling",
     href: "/enquiry-form",
  },
  {
    text: "JEE • NEET • CAT • GATE 2026 — Entrance Exam Updates Live",
    href: "/exams",
  },
  {
    text: "Counselling, Cutoffs & Results • Never Miss an Update",
    href: "/get-free-counselling",
  },
]

export function AnnouncementBar() {
  return (
    <div className="relative w-full overflow-hidden bg-yellow-400 text-[#1f2a44]">
      
      {/* Track */}
      <div className="flex w-max animate-marquee whitespace-nowrap">

        {/* DUPLICATE content for infinite loop */}
        {[...announcements, ...announcements].map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="flex items-center gap-2 px-8 py-2 text-sm md:text-[15px] font-poppins hover:underline"
          >
            <Megaphone className="h-4 w-4" />
            <span className="font-medium">{item.text}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}