"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const slides = [
  {
    banner: "/banners/new/UAi_Campus_Pic.jpg",
    logo: "/universities-logos/new/UAi_Logo.png",
    name: "University of Artificial Intelligence"
  },
  {
    banner: "/banners/new/birla_global.png",
    logo: "/universities-logos/new/bgu-logo.png",
    name: "Birla Global University"
  },
  {
    banner: "/banners/new/centurion.png",
    logo: "/universities-logos/new/Centurion_University_Logo.png",
    name: "Centurion University"
  },
  {
    banner: "/banners/new/Symbiosis_university_banner.jpg",
    logo: "/universities-logos/new/Symbiosis_university_logo.png",
    name: "Symbiosis university"
  },
  {
    banner: "/banners/new/dypatiluniversity_banner.png",
    logo: "/universities-logos/new/dypatiluniversity_logo.png",
    name: "Dr. D. Y. Patil University"
  }
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[650px] md:h-[700px] lg:h-[750px] overflow-hidden flex items-center">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(${(index - current) * 100}%)`,
            }}
          >
            {/* Banner Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.banner}')` }}
            />

            {/* Logo Badge - Slides with the image */}
            <div className="absolute top-6 left-6 md:top-10 md:left-12 z-20 bg-white/30 backdrop-blur-md p-3 md:p-4 rounded-xl border border-white/20 shadow-sm transition-opacity hover:bg-white/40">
              <img
                src={slide.logo}
                alt={`${slide.name} Logo`}
                className="w-auto h-auto max-w-[120px] max-h-[80px] md:max-w-[250px] md:max-h-[140px] object-contain"
              />
            </div>
          </div>
        ))}

        {/* Fixed Dark Overlays - Stay in place while images slide */}
        <div className="absolute inset-0 bg-black/40 lg:bg-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-dark)]/90 via-[var(--overlay-dark)]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[var(--overlay-dark)]/80 pointer-events-none" />
      </div>


      {/* Content Container */}
      <div className="relative z-10 w-full mx-auto px-6 md:px-12 lg:px-16 h-full flex flex-col justify-end md:justify-center items-center lg:items-end pb-8 md:pb-0">
        <div className="w-full lg:w-[55%] mb-10 md:mb-0 flex flex-col items-center lg:items-start text-center lg:text-left">

          <h1 className="font-heading text-3xl md:text-5xl lg:text-[54px] font-bold text-white mb-6 md:mb-8 leading-tight lg:leading-[1.3]">
            Your Gateway to Top <br className="hidden md:block" />
            Colleges in India & Abroad
          </h1>

          {/* Search Bar - Mobile simplified, Desktop with button */}
          <div className="w-full max-w-[650px] mb-6 md:mb-10">
            <div className="relative bg-card rounded-full p-1.5 md:p-2 shadow-2xl flex items-center gap-2">
              <div className="flex pl-4 pr-1">
                <Search className="h-5 w-5 text-[var(--deep-blue)]" />
              </div>
              <input
                type="text"
                placeholder="Search college, exams, courses..."
                className="w-full flex-1 px-2 md:px-0 py-3 bg-transparent text-foreground placeholder:text-muted-foreground text-sm md:text-base focus:outline-none"
              />
              <button className="hidden md:block bg-primary hover:bg-[var(--blue-hover)] text-primary-foreground px-8 py-3 rounded-full text-base font-medium transition-all active:scale-95">
                Search
              </button>
            </div>
          </div>

          {/* CTA Buttons - Responsive: Circular icons on mobile, Pill buttons on desktop */}
          {/* CTA Buttons - under search bar */}
          <div className="flex gap-6 w-full justify-center lg:justify-start lg:ml-16 mt-6">

            {/* Enquire Now */}
            <EnquiryForm
              trigger={
                <button
                  className="
          group flex items-center justify-between
          w-[240px] px-7 py-4
          rounded-full
          bg-gradient-to-r from-primary to-[var(--purple)]
          border-[3px] border-white/30
          text-white font-medium
          shadow-lg hover:shadow-xl
          transition-all
        "
                >
                  <span className="text-base">Enquire Now</span>

                  <ArrowUpRight
                    className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </button>
              }
            />

            {/* Study Abroad */}
            <a
              href="/home/study-abroad"
              className="
      group flex items-center justify-between
      w-[240px] px-7 py-4
      rounded-full
      bg-gradient-to-r
      from-[var(--study-abroad-primary)]
      to-[var(--study-abroad-secondary)]
      border-[3px] border-white/30
      text-white font-medium
      shadow-lg hover:shadow-xl hover:opacity-90
      transition-all
    "
            >
              <span className="text-base">Study Abroad</span>

              <ArrowUpRight
                className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

          </div>

        </div>
      </div>

      {/* Carousel Dots - Slightly larger for mobile tap targets */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all 
              ${current === index
                ? "bg-primary w-6 md:w-8 ring-2 ring-white"
                : "bg-white/50 hover:bg-white"
              }
            `}
          />
        ))}
      </div>
    </section>
  )
}