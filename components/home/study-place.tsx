"use client"

import { ChevronLeft, ChevronRight, Landmark } from "lucide-react"
import { useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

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
    <section
      className="py-16 bg-white"
    >
      <div className="container max-w-screen-xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
          Choose Your Favourite Destination!
        </h2>
        <p className="text-muted-foreground text-lg mb-12">
          Trending Colleges & Universities
        </p>

        {/* SLIDER */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory"
          >
            {destinations.map((item, index) => (
              <div
                key={index}
                data-slide
                className="snap-start flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 h-[220px] rounded-xl overflow-hidden relative group cursor-pointer border border-border/50"
              >
                {/* Optimized Image using Next.js Image */}
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Half Overlay */}
                <div className="absolute bottom-0 left-0 w-full h-[35%] bg-primary/60 backdrop-blur-[1px] transition-colors group-hover:bg-primary/70" />

                {/* Content */}
                <div className="absolute bottom-4 left-4 flex flex-col items-start gap-3 text-primary-foreground z-10">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border-[3px] border-white/15">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium">{item.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ARROWS - Using Button component */}
          <div className="flex justify-center gap-2 mt-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full bg-primary/40 text-primary-foreground hover:bg-primary hover:text-primary-foreground"
              aria-label="Previous destination"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              variant="default"
              size="icon"
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full"
              aria-label="Next destination"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
