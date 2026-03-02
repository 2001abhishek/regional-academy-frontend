"use client"

import { Landmark, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useEffect } from "react"
import Image from "next/image"

const destinations = [
  { name: "Odisha", image: "/destinations/odisha.png" },
  { name: "Kolkata", image: "/destinations/kolkata.png" },
  { name: "Pune", image: "/destinations/pune.png" },
  { name: "Bangalore", image: "/destinations/bangalore.png" },
  { name: "Delhi", image: "/destinations/delhi.png" },
  { name: "Mumbai", image: "/destinations/mumbai.png" },
  { name: "Chennai", image: "/destinations/chennai.png" },
  { name: "Hyderabad", image: "/destinations/hyderabad.png" },
]

export function StudyPlace() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  const startAutoScroll = () => {
  const slider = sliderRef.current
  if (!slider) return

  const speed = 0.5

  const animate = () => {
    if (!slider) return

    slider.scrollLeft += speed

    if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
      slider.scrollLeft = 0
    }

    animationRef.current = requestAnimationFrame(animate)
  }

  animationRef.current = requestAnimationFrame(animate)
}

const stopAutoScroll = () => {
  if (animationRef.current) {
    cancelAnimationFrame(animationRef.current)
    animationRef.current = null
  }

}
 
useEffect(() => {
  startAutoScroll()

  return () => {
    stopAutoScroll()
  }
}, [])
const scroll = (direction: "left" | "right") => {
  const slider = sliderRef.current
  if (!slider) return

  stopAutoScroll()

  const scrollAmount = slider.clientWidth * 0.8

  slider.scrollBy({
    left: direction === "left" ? -scrollAmount : scrollAmount,
    behavior: "smooth",
  })

  // Resume auto scroll after 3 seconds of no interaction
  setTimeout(() => {
    startAutoScroll()
  }, 3000)
}

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* HEADING */}
        <h2 className="font-heading font-bold text-[30px] sm:text-[40px] lg:text-[56px] mb-4">
          <span className="text-[#0F172A]">Choose Your Favourite</span>{" "}
          <span className="text-[#5C6EEA]">Destination!</span>
        </h2>

        <p className="text-[15px] sm:text-[16px] lg:text-[18px] text-[#64748B] mb-14">
          Trending Colleges & Universities
        </p>

        <div className="relative">

          {/* LEFT ARROW */}
          <button
            onClick={() => scroll("left")}
            className="
              flex
              absolute left-2 md:-left-6 lg:-left-10
              top-1/2 -translate-y-1/2
              z-30
              bg-white/90 backdrop-blur
              shadow-lg
              w-9 h-9 md:w-10 md:h-10 lg:w-12 lg:h-12
              rounded-full items-center justify-center
              hover:bg-primary hover:text-white
              transition-all duration-300
            "
          >
            <ChevronLeft />
          </button>

          {/* SLIDER */}
          <div className="px-6">
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
            >
              {[...destinations, ...destinations].map((item, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-full sm:w-1/2 lg:w-[360px] h-[260px] rounded-xl overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute bottom-0 left-0 w-full h-[35%] bg-primary/60" />

                  <div className="absolute bottom-7 left-4 z-10 flex flex-col items-start gap-2 text-white">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center border-[3px] border-white/15">
                      <Landmark className="w-6 h-6" />
                    </div>
                    <span className="text-lg font-medium">
                      {item.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT ARROW */}
          <button
            onClick={() => scroll("right")}
            className="
              flex
              absolute right-2 md:-right-6 lg:-right-10
              top-1/2 -translate-y-1/2
              z-30
              bg-white/90 backdrop-blur
              shadow-lg
              w-9 h-9 md:w-10 md:h-10 lg:w-12 lg:h-12
              rounded-full items-center justify-center
              hover:bg-primary hover:text-white
              transition-all duration-300
            "
          >
            <ChevronRight />
          </button>

        </div>
      </div>
    </section>
  )
}