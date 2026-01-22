"use client"
import { useEffect, useState, useRef } from "react"
import { useTheme } from "@/contexts/theme-context"

// Pure React Count-Up Logic
function AnimatedNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const countRef = useRef<HTMLDivElement>(null)

  // Parse "10K+" -> number: 10, suffix: "K+"
  const numericTarget = parseInt(value.replace(/[^0-9]/g, ""))
  const suffix = value.replace(/[0-9]/g, "")

  useEffect(() => {
    let start = 0
    const duration = 2000 // 2 seconds
    const totalFrames = 60
    const increment = numericTarget / totalFrames

    // Intersection Observer to start animation when visible
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const timer = setInterval(() => {
          start += increment
          if (start >= numericTarget) {
            setDisplayValue(numericTarget)
            clearInterval(timer)
          } else {
            setDisplayValue(Math.floor(start))
          }
        }, duration / totalFrames)
      }
    }, { threshold: 0.1 })

    if (countRef.current) observer.observe(countRef.current)

    return () => observer.disconnect()
  }, [numericTarget])

  return <span ref={countRef}>{displayValue}{suffix}</span>
}

export function StatsSection() {
  const { colors, isStudyAbroad } = useTheme()

  const stats = [
    { value: "10K+", label: "Successful Admissions" },
    { value: "30+", label: "Cities Covered" },
    { value: "11+", label: "Years of Excellence" },
    { value: "500K+", label: "Education Counseling" },
  ]

  // Define gradient colors based on theme
  const gradientLeft = isStudyAbroad
    ? `linear-gradient(to right, var(--study-abroad-primary), var(--study-abroad-accent))`
    : `linear-gradient(to right, var(--primary), var(--purple-gradient))`

  const gradientRight = isStudyAbroad
    ? `linear-gradient(to right, var(--study-abroad-secondary), var(--study-abroad-primary))`
    : `linear-gradient(to right, var(--secondary), var(--cyan-gradient))`

  return (
    <section className="relative w-full">
      {/* Mobile/Tablet: Stacked 2x2 grid */}
      <div className="lg:hidden">
        <div className="grid grid-cols-2">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`py-8 px-4 text-center transition-all duration-300 ${index % 2 !== 0 ? "border-l border-white/20" : ""
                }`}
              style={{
                background: index < 2 ? gradientLeft : gradientRight,
              }}
            >
              <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
                <AnimatedNumber value={stat.value} />
              </div>
              <div className="text-xs sm:text-sm text-white/80 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: Two-tone horizontal layout */}
      <div className="hidden lg:flex w-full">
        {/* Left section */}
        <div
          className="flex-1 py-8 transition-all duration-300"
          style={{ background: gradientLeft }}
        >
          <div className="flex justify-end">
            <div className="flex items-center">
              {stats.slice(0, 2).map((stat, index) => (
                <div key={index} className={`text-center px-8 xl:px-12 ${index < 1 ? "border-r border-white/30" : ""}`}>
                  <div className="font-heading text-4xl xl:text-5xl font-bold text-white">
                    <AnimatedNumber value={stat.value} />
                  </div>
                  <div className="text-sm text-white/80 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right section */}
        <div
          className="flex-1 py-8 transition-all duration-300"
          style={{ background: gradientRight }}
        >
          <div className="flex justify-start">
            <div className="flex items-center">
              {stats.slice(2, 4).map((stat, index) => (
                <div key={index} className={`text-center px-8 xl:px-12 ${index < 1 ? "border-r border-white/30" : ""}`}>
                  <div className="font-heading text-4xl xl:text-5xl font-bold text-white">
                    <AnimatedNumber value={stat.value} />
                  </div>
                  <div className="text-sm text-white/80 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}