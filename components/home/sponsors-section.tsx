"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useState, useEffect } from "react"
import { getSponsors, Sponsor } from "@/lib/api/home-page"

interface SponsorsSectionProps {
  initialSponsors?: Sponsor[]
}

export function SponsorsSection({ initialSponsors }: SponsorsSectionProps) {
  const [sponsors, setSponsors] = useState<Sponsor[]>(initialSponsors || [])
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!initialSponsors || initialSponsors.length === 0) {
      getSponsors().then(setSponsors).catch(err => console.error("Failed to fetch sponsors", err))
    }
  }, [initialSponsors])

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return
    sliderRef.current.scrollBy({
      left: dir === "left" ? -500 : 500,
      behavior: "smooth",
    })
  }

  if (sponsors.length === 0) return null;

  return (
    <section className="py-20 bg-[var(--section-bg)]">
      <div className="container max-w-screen-xl mx-auto px-4 relative">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[var(--navy)]">
            Our <span className="text-primary">Partners</span> & Sponsors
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

        {/* Slider - Restored to Large Carousel Style */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-8 items-center"
        >
          {sponsors.map((sponsor) => (
             <div 
                key={sponsor.id} 
                className="min-w-[300px] md:min-w-[500px] lg:min-w-[650px] aspect-video relative rounded-2xl overflow-hidden group select-none border border-border bg-gradient-to-br from-[var(--very-light-blue)] to-[var(--light-lavender)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center p-8 text-center"
            >
                {/* Logo with Black & White Overlay Effect */}
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <div className="h-3/4 w-full flex items-center justify-center p-4">
                         <img 
                            src={sponsor.logoUrl} 
                            alt={sponsor.name} 
                            className="max-w-[90%] max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500" 
                        />
                    </div>
                    
                    <div className="mt-2 text-center">
                        <h3 className="text-xl md:text-2xl font-bold text-[var(--navy)] font-heading">
                            {sponsor.name}
                        </h3>
                        {sponsor.websiteUrl && (
                             <a 
                                href={sponsor.websiteUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-block bg-primary text-white px-6 py-2 rounded-full text-sm font-medium shadow-md hover:bg-primary/90 transition-colors"
                             >
                                Visit Website
                             </a>
                        )}
                    </div>
                </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}