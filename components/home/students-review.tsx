"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Computer Science at IIT Delhi",
    message:
      "Regional Academy provided me with excellent guidance during my JEE preparation. The college comparison tools and expert counseling helped me secure my dream seat at IIT Delhi.",
    image: "/students-review/student1.png",
  },
  {
    name: "Rahul Verma",
    role: "Software Developer at Amazon",
    message:
      "I was confused about which engineering branch to choose. The mentors here clarified my doubts and helped me pick the right path. Highly recommended for every aspirant!",
    image: "/students-review/student2.png",
  },
  {
    name: "Anjali Das",
    role: "Medical Student at AIIMS",
    message:
      "The admission process can be overwhelming, but Regional Academy made it smooth. Their detailed insights into medical colleges were a lifesaver for my NEET journey.",
    image: "/students-review/student3.png", // Group photo implying community/support
  },
  {
    name: "Sneha Patel",
    role: "B.Tech Student at VIT",
    message:
      "A fantastic platform for finding the best colleges in India. The reviews and placement data are very accurate and helped me make an informed decision.",
    image: "/students-review/student1.png",
  },
  {
    name: "Vikram Singh",
    role: "MBA at IIM Bangalore",
    message:
      "From CAT preparation tips to GD/PI guidance, Regional Academy was there at every step. Truly the best admission consultant in the region.",
    image: "/students-review/student2.png",
  },
  {
    name: "Arjun Mehta",
    role: "Student at NIT Trichy",
    message:
      "I found the mock tests and previous year papers extremely helpful. The community support is also great for clearing doubts instantly.",
    image: "/students-review/student2.png",
  },
]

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
