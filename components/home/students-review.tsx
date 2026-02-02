"use client"

import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react"
import { useRef, useState, useEffect } from "react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Computer Science at IIT Delhi",
    message:
      "Regional Academy provided me with excellent guidance during my JEE preparation. The college comparison tools and expert counseling helped me secure my dream seat at IIT Delhi.",
    image: "/students-review/student1.png",
    video: "/students-review/videos/student-1.mp4",
  },
  {
    name: "Rahul Verma",
    role: "Software Developer at Amazon",
    message:
      "I was confused about which engineering branch to choose. The mentors here clarified my doubts and helped me pick the right path. Highly recommended for every aspirant!",
    image: "/students-review/student2.jpg",
    video: "/students-review/videos/student-2.mp4",
  },
  {
    name: "Anjali Das",
    role: "Medical Student at AIIMS",
    message:
      "The admission process can be overwhelming, but Regional Academy made it smooth. Their detailed insights into medical colleges were a lifesaver for my NEET journey.",
    image: "/students-review/student3.png",
    video: "/students-review/videos/student-3.mp4",
  },
  {
    name: "Sneha Patel",
    role: "B.Tech Student at VIT",
    message:
      "A fantastic platform for finding the best colleges in India. The reviews and placement data are very accurate and helped me make an informed decision.",
    image: "/students-review/student4.png",
  }
]

// Individual testimonial card component with video support
function TestimonialCard({ item }: { item: typeof testimonials[0] }) {
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Handle video ready to play
  const handleVideoLoaded = () => {
    setVideoLoaded(true)
  }

  // Check if video is already loaded (e.g., from cache) on mount
  useEffect(() => {
    if (videoRef.current && item.video) {
      if (videoRef.current.readyState >= 3) {
        setVideoLoaded(true)
      }
    }
  }, [item.video])

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setIsMuted(!isMuted)
  }

  return (
    <div className="min-w-[300px] md:min-w-[350px] lg:min-w-[400px] h-[450px] relative rounded-2xl overflow-hidden shadow-xl group select-none">
      {/* Background Image - shown first or as fallback */}
      <img
        src={item.image}
        alt={item.name}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${item.video && videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
      />

      {/* Video - shown after loading */}
      {item.video && (
        <>
          <video
            ref={videoRef}
            src={item.video}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            onCanPlayThrough={handleVideoLoaded}
            onLoadedData={handleVideoLoaded}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'
              }`}
          />

          {/* Volume Control Button */}
          {videoLoaded && (
            <button
              onClick={toggleMute}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 border border-white/10"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          )}
        </>
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end h-full">
        <h3 className="text-2xl font-bold text-white mb-1 font-heading">
          {item.name}
        </h3>

        <p className="text-white/80 text-sm font-medium mb-4">
          {item.role}
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
          <p className="text-white/90 text-sm leading-relaxed line-clamp-4">
            {item.message}
          </p>
        </div>
      </div>
    </div>
  )
}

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
          <h2 className="font-heading text-white text-3xl md:text-4xl">
            What our students have to say
          </h2>

          <div className="flex gap-3">
            <button
              role="button"
              onClick={() => scroll("left")}
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg cursor-pointer bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              role="button"
              onClick={() => scroll("right")}
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg cursor-pointer bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition backdrop-blur-sm"
              aria-label="Next slide"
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
          {testimonials.map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
