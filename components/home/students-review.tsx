"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"

const testimonials = Array.from({ length: 6 }).map(() => ({
  name: "Bulkin Simons",
  role: "Software Engineer at Google",
  message:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmodadipiscing elit, sed do eiusmod",
  image: "/student.jpg",
}))

export function StudentsReview() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return
    sliderRef.current.scrollBy({
      left: dir === "left" ? -350 : 350,
      behavior: "smooth",
    })
  }

  return (
    <section
      className="py-16"
      style={{
        background: "linear-gradient(180deg, var(--dark-blue) 0%, #000431 100%)",
      }}
    >
      <div className="container max-w-screen-xl mx-auto px-4 relative">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-heading text-white">
            What our students have to say
          </h2>

          <div className="flex gap-3">
            <button
              role="button"
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full cursor-pointer bg-[var(--dark-blue)] text-white flex items-center justify-center hover:bg-primary transition"
            >
              <ChevronLeft />
            </button>

            <button
              role="button"
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full cursor-pointer bg-primary text-white flex items-center justify-center hover:scale-105 transition"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="min-w-[320px] lg:min-w-[360px] bg-card rounded-2xl p-8 text-center shadow-lg"
            >
              {/* Avatar */}
              <div className="flex justify-center mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
              </div>

              {/* Name */}
              <h3 className="text-xl font-semibold text-foreground mb-1">
                {item.name}
              </h3>

              {/* Role */}
              <p className="text-primary font-medium mb-4">
                {item.role}
              </p>

              {/* Message */}
              <p className="text-muted-foreground leading-relaxed text-sm">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
