"use client"

import Link from "next/link"
import { Megaphone } from "lucide-react"
import { EnquiryForm } from "@/components/enquiry-form"

const announcements = [
  {
    text: "JEE Main 2026 Session 2 Registration LIVE • Apply Now",
    href: "/news/jee-main-2026",
    type: "link",
  },
  {
    text: "Admissions Open for 2026 • Apply Early & Get Priority Counselling",
    type: "enquiry",
  },
  {
    text: "JEE • NEET • CAT • GATE 2026 — Entrance Exam Updates Live",
    href: "/exams",
    type: "link",
  },
  {
    text: "Counselling, Cutoffs & Results • Never Miss an Update",
    href: "/get-free-counselling",
    type: "link",
  },
]

export function AnnouncementBar() {
  return (
    <div className="relative w-full overflow-hidden bg-yellow-400 text-[#1f2a44]">
      <div className="flex w-max whitespace-nowrap animate-marquee">

        {[...announcements, ...announcements].map((item, index) => {
          if (item.type === "enquiry") {
            return (
              <EnquiryForm
                key={index}
                trigger={
                  <button className="flex items-center gap-2 px-10 py-2 text-sm md:text-[15px] font-poppins font-medium hover:underline cursor-pointer">
                    <Megaphone className="h-4 w-4" />
                    {item.text}
                  </button>
                }
              />
            )
          }

          return (
            <Link
              key={index}
              href={item.href!}
              className="flex items-center gap-2 px-10 py-2 text-sm md:text-[15px] font-poppins font-medium hover:underline"
            >
              <Megaphone className="h-4 w-4" />
              {item.text}
            </Link>
          )
        })}
      </div>
    </div>
  )
}