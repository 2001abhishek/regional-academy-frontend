"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const slides = [
  {
    banner: "/banners/new/kiit.png",
    logo: "/universities-logos/new/kiit_logo.png",
    name: "KIIT University"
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
    banner: "/banners/new/soa.png",
    logo: "/universities-logos/new/soa-logo.png",
    name: "SOA University"
  },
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
            <div className="absolute top-6 left-6 md:top-10 md:left-12 z-20">
              <img
                src={slide.logo}
                alt={`${slide.name} Logo`}
                className="w-24 h-24 md:w-50 md:h-50 object-contain"
                style={{ filter: "drop-shadow(var(--shadow-bold-dark))" }}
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
          <div className="flex flex-row gap-6 md:gap-4 w-full md:w-auto justify-center lg:justify-start">
            <EnquiryForm
              trigger={
                <button className="flex flex-col md:flex-row items-center md:justify-between gap-2 md:gap-0 w-auto md:w-[240px] px-0 md:px-7 py-0 md:py-4 cursor-pointer group md:rounded-full md:bg-gradient-to-r md:from-primary md:to-[var(--purple)] md:border-[3px] md:border-white/30 md:hover:shadow-xl md:transition-all">
                  <div className="w-14 h-14 md:w-auto md:h-auto rounded-full bg-gradient-to-r from-primary to-[var(--purple)] md:bg-none md:bg-transparent text-white font-medium text-base shadow-lg md:shadow-none hover:shadow-xl md:hover:shadow-none transition-all hover:scale-105 md:hover:scale-100 flex items-center justify-center md:block">
                    <svg className="w-7 h-7 md:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                    </svg>
                    <span className="hidden md:inline">Enquire Now</span>
                  </div>
                  <span className="text-white text-sm font-medium md:hidden">Enquire Now</span>
                  <ArrowUpRight className="hidden md:block h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              }
            />

            <a
              href="https://wa.me/918018979222?text=Hi%20Regional%20Academy!%20I%20am%20interested%20in%20getting%20admission%20guidance.%20Please%20help%20me%20choose%20the%20right%20college."
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col md:flex-row items-center md:justify-between gap-2 md:gap-0 w-auto md:w-[240px] px-0 md:px-7 py-0 md:py-4 cursor-pointer group md:rounded-full md:bg-gradient-to-r md:from-secondary md:to-primary md:border-[3px] md:border-white/30 md:hover:shadow-xl md:transition-all"
            >
              <div className="w-14 h-14 md:w-auto md:h-auto rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] md:bg-none md:bg-transparent text-white font-medium text-base shadow-lg md:shadow-none hover:shadow-xl md:hover:shadow-none transition-all hover:scale-105 md:hover:scale-100 flex items-center justify-center md:flex md:flex-row md:items-center md:gap-2">
                <svg className="w-7 h-7 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="hidden md:inline">WhatsApp</span>
              </div>
              <span className="text-white text-sm font-medium md:hidden">WhatsApp</span>
              <ArrowUpRight className="hidden md:block h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            <a
              href="/home/study-abroad"
              className="flex flex-col md:flex-row items-center md:justify-between gap-2 md:gap-0 w-auto md:w-[240px] px-0 md:px-7 py-0 md:py-4 cursor-pointer group md:rounded-full md:bg-gradient-to-r md:from-[var(--study-abroad-primary)] md:to-[var(--study-abroad-secondary)] md:border-[3px] md:border-white/30 md:hover:shadow-xl md:hover:opacity-90 md:transition-all"
            >
              <div className="w-14 h-14 md:w-auto md:h-auto rounded-full bg-gradient-to-r from-[var(--study-abroad-primary)] to-[var(--study-abroad-secondary)] md:bg-none md:bg-transparent text-white font-medium text-base shadow-lg md:shadow-none hover:shadow-xl md:hover:shadow-none transition-all hover:scale-105 md:hover:scale-100 flex items-center justify-center md:flex md:flex-row md:items-center md:gap-2">
                <svg className="w-7 h-7 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="hidden md:inline">Study Abroad</span>
              </div>
              <span className="text-white text-sm font-medium md:hidden">Study Abroad</span>
              <ArrowUpRight className="hidden md:block h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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