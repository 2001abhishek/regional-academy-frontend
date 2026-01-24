"use client"

import { Download, Star } from "lucide-react"
import Link from "next/link"
import { getInstitutionsList } from "@/app/api/institutions"

export function CollegesSection() {
  const colleges = getInstitutionsList()

  return (
    <section className="py-10 md:py-16 bg-[var(--section-bg)]">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h2 className="font-heading text-xl md:text-2xl lg:text-3xl text-foreground">
              Colleges & University's
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Explore our Popular Colleges
            </p>
          </div>

          <button
            role="button"
            type="button"
            className="heading-button border-foreground hover:border-primary text-foreground hover:text-white transition text-sm md:text-base px-4 md:px-6 py-2 w-fit"
          >
            All Colleges
          </button>
        </div>

        {/* Grid - Responsive: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {colleges.map((item, index) => {
            // Create link URL if slug exists
            const linkUrl = item.slug
              ? `/${item.country}/${item.type}/${item.slug}`
              : "#"

            const CardWrapper = item.slug ? Link : "div"

            return (
              <CardWrapper
                key={index}
                href={linkUrl}
                className="group bg-card relative overflow-hidden rounded-xl border border-border shadow-sm hover:shadow-md transition cursor-pointer block"
              >
                {/* Image Wrapper */}
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-36 sm:h-40 md:h-48 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />

                  {/* Download Button */}
                  <button
                    role="button"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      // Add download logic here
                    }}
                    className="absolute top-2 left-2 md:top-4 md:left-4 cursor-pointer flex items-center gap-2 md:gap-3 bg-secondary text-white text-xs md:text-sm lg:text-base font-medium px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg shadow-md hover:opacity-90 transition"
                  >
                    <Download className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="hidden xs:inline sm:inline">Download Brochure</span>
                    <span className="xs:hidden sm:hidden">Brochure</span>
                  </button>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition" />

                  {/* Coming Soon Badge for items without slug */}
                  {!item.slug && (
                    <div className="absolute top-2 right-2 bg-muted text-muted-foreground text-xs px-2 py-1 rounded-md">
                      Coming Soon
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-3 md:p-4">
                  <p className="text-xs md:text-sm lg:text-base text-muted-foreground mb-1 truncate">
                    {item.location}
                  </p>

                  <h3 className="font-semibold text-foreground text-sm md:text-base lg:text-lg mb-2 md:mb-3 line-clamp-2">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm lg:text-base text-muted-foreground mb-2 md:mb-3">
                    <span>⏱ {item.duration}</span>
                    <span>🎓 {item.students}</span>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(item.rating)
                              ? "fill-primary text-primary"
                              : "fill-muted text-muted"
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground ml-1">
                        {item.rating}
                      </span>
                    </div>

                    <span className="text-xs md:text-sm font-medium text-primary hover:underline transition-colors">
                      {item.slug ? "View Details" : "Coming Soon"}
                    </span>
                  </div>
                </div>
              </CardWrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}