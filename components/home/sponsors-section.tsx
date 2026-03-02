"use client"

import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { useRef } from "react"

const sponsors = [
  { name: " Parents Review", video: "" },
  { name: "Student Review", video: "" },
  { name: "Institute Review", video: "" },
  { name: "Others Review", video: "" },
]

function SponsorCard({ item }: { item: typeof sponsors[0] }) {
  return (
    <div className="min-w-[300px] md:min-w-[500px] lg:min-w-[650px] aspect-video relative rounded-2xl overflow-hidden group select-none border border-border bg-gradient-to-br from-[var(--very-light-blue)] to-[var(--light-lavender)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-2 transition-all duration-300">

      {item.video ? (
        <video
          src={item.video}
          controls
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

          {/* Play Icon */}
          <div className="w-16 h-16 rounded-full bg-theme-primary text-white flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Play className="w-6 h-6 ml-1" />
          </div>

          <h3 className="text-xl font-bold text-[var(--navy)] mb-4 font-heading">
            {item.name}
          </h3>

          <div className="bg-theme-primary text-white px-6 py-2 rounded-full text-sm font-medium shadow-md">
            We will upload it soon
          </div>

        </div>
      )}
    </div>
  )
}

export function SponsorsSection() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return
    sliderRef.current.scrollBy({
      left: dir === "left" ? -500 : 500,
      behavior: "smooth",
    })
  }

  return (
    <section className="py-20 bg-[var(--section-bg)]">
      <div className="container max-w-screen-xl mx-auto px-4 relative">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-heading text-[var(--navy)]">
            Sponsors
          </h2>

          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-[var(--light-lavender)] text-[var(--navy)] shadow-md flex items-center justify-center hover:bg-theme-primary hover:text-white transition"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-[var(--light-lavender)] text-[var(--navy)] shadow-md flex items-center justify-center hover:bg-theme-primary hover:text-white transition"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-4"
        >
          {sponsors.map((item, index) => (
            <SponsorCard key={index} item={item} />
          ))}
        </div>

      </div>
    </section>
  )
}