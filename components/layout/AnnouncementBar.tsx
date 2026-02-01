"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { Megaphone } from "lucide-react"

const announcements = [
  {
    text: "Admissions Open for 2026 • Apply Early & Get Priority Counselling",
    href: "/admissions",
    highlight: true,
  },
  {
    text: "JEE • NEET • CAT • GATE 2026 — Entrance Exam Updates Live",
    href: "/exams",
  },
  {
    text: "Counselling, Cutoffs & Results • Never Miss an Update",
    href: "/alerts",
  },
]

export function AnnouncementBar() {
  const [active, setActive] = useState(0)
  const paused = useRef(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!paused.current) {
        setActive((prev) => (prev + 1) % announcements.length)
      }
    }, 3200)

    return () => clearInterval(interval)
  }, [])

  return (
    <div
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      className="
        relative w-full overflow-hidden
        bg-gradient-to-r from-[var(--theme-primary)] to-[var(--purple-gradient)]
        text-white
        shadow-md
      "
    >
      {/* subtle glass overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-md" />

      <div className="relative h-11 flex items-center justify-center">
        {/* LIVE badge */}
        <div className="absolute left-4 hidden md:flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
          <span className="text-xs font-semibold tracking-wide uppercase">
            Live
          </span>
        </div>

        {/* Rotating text */}
        {announcements.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`
              absolute flex items-center gap-2
              text-sm md:text-[15px]
              font-medium font-poppins
              transition-all duration-700 ease-out
              ${
                index === active
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }
            `}
          >
            <Megaphone className="h-4 w-4 opacity-90" />

            <span
              className={
                item.highlight
                  ? "font-semibold tracking-wide"
                  : "opacity-95"
              }
            >
              {item.text}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
