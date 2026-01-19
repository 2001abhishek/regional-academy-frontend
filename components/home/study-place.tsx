"use client"

import { ChevronLeft, ChevronRight, Landmark } from "lucide-react"
import { useRef } from "react"

const destinations = [
  { name: "Bangalore", image: "/bangalore.png" },
  { name: "Delhi", image: "/delhi.jpg" },
  { name: "Mumbai", image: "/mumbai.jpg" },
  { name: "Chennai", image: "/chennai.jpg" },
  { name: "Hyderabad", image: "/hyderabad.jpg" },
  { name: "Pune", image: "/pune.jpg" },
  { name: "Kolkata", image: "/kolkata.jpg" },
]

export function StudyPlace() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return

    const card = sliderRef.current.querySelector<HTMLDivElement>("[data-slide]")
    if (!card) return

    const gap = 24 // gap-6
    const slideAmount = card.clientWidth + gap

    sliderRef.current.scrollBy({
      left: direction === "left" ? -slideAmount : slideAmount,
      behavior: "smooth",
    })
  }

  return (
    <section className="py-16 bg-white">
      <div className="container max-w-screen-xl mx-auto px-4 text-center">
        <h2 className="font-heading text-[#252641]">
          Choose Your Favourite Destination!
        </h2>
        <p className="text-gray-500 text-lg mb-12">
          Trending Colleges & Universities
        </p>

        {/* SLIDER */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="
              flex gap-6 overflow-x-auto scroll-smooth no-scrollbar
              snap-x snap-mandatory
            "
          >
            {destinations.map((item, index) => (
              <div
                key={index}
                data-slide
                className="
                  snap-start flex-shrink-0
                  w-full              /* MOBILE: 1 image */
                  sm:w-1/2
                  lg:w-1/4             /* DESKTOP: 4 images */
                  h-[200px]
                  rounded-xl overflow-hidden relative group cursor-pointer
                "
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-[#2b3fa8]/60" />

                {/* Content */}
                <div className="absolute bottom-4 left-4 flex flex-col items-start gap-3 text-white z-10">
                  <div className="w-10 h-10 rounded-full bg-[#5b72ee] flex items-center justify-center border-[3px] border-[rgba(255,255,255,0.14)]">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">{item.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ARROWS */}
          <div className="flex justify-center gap-2 mt-10">
            <button role="button"
              onClick={() => scroll("left")}
              className="cursor-pointer w-12 h-12 rounded-full bg-[#a8b3f6] text-white flex items-center justify-center hover:bg-[#5b72ee] transition"
            >
              <ChevronLeft />
            </button>

            <button role="button"
              onClick={() => scroll("right")}
              className="cursor-pointer w-12 h-12 rounded-full bg-[#5b72ee] text-white flex items-center justify-center hover:scale-105 transition"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}