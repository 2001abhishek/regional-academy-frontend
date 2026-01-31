"use client"

import { Landmark } from "lucide-react"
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
  const isPaused = useRef(false)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const speed = 0.45

    const animate = () => {
      if (!isPaused.current) {
        slider.scrollLeft += speed
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0
        }
      }
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* HEADING */}
        <h2
          className="
            font-heading font-bold
            text-[30px] sm:text-[40px] lg:text-[56px]
            leading-tight tracking-[-0.02em] mb-4
          "
        >
          <span className="text-[#0F172A]">
            Choose Your Favourite
          </span>{" "}
          <span className="text-[#5C6EEA]">
            Destination!
          </span>
        </h2>

        <p className="text-[15px] sm:text-[16px] lg:text-[18px] text-[#64748B] mb-14">
          Trending Colleges & Universities
        </p>

        {/* SLIDER */}
        <div className="relative">
          <div
            ref={sliderRef}
            onMouseEnter={() => (isPaused.current = true)}
            onMouseLeave={() => (isPaused.current = false)}
            className="flex gap-6 overflow-x-hidden no-scrollbar"
          >
            {[...destinations, ...destinations].map((item, index) => (
              <div
                key={index}
                className="
                  relative flex-shrink-0
                  w-full sm:w-1/2 lg:w-[360px]
                  h-[260px]
                  rounded-xl overflow-hidden
                  group cursor-pointer
                  border border-border/50
                "
              >
                {/* IMAGE */}
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="
                    object-cover
                    transition-transform duration-500
                    group-hover:scale-110
                  "
                />

                {/* TRANSPARENT BLUE BAND */}
                <div className="absolute bottom-0 left-0 w-full h-[35%] bg-primary/60" />

                {/* ICON + TEXT (LEFT) */}
                <div className="absolute bottom-4 left-4 z-10 flex flex-col items-start gap-2 text-primary-foreground">
                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center border-[3px] border-white/15">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

