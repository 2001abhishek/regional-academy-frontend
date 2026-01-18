"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const heroImages = [
  "/hero-img.jpg",
  "/hero-img.jpg",
  "/hero-img.jpg",
  "/hero-img.jpg",
];


export function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);


  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden flex items-center">

      <div className="absolute inset-0 z-0">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-in-out"
            style={{
              backgroundImage: `url('${img}')`,
              transform: `translateX(${(index - current) * 100}%)`,
            }}
          >
            <div className="absolute inset-0 bg-[transparent]/50 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#000A3D]/70" />
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full mx-auto px-8 h-full flex flex-col justify-center items-end">
        <div className="lg:w-[50%] flex flex-col items-start text-left">
          <h1 className="font-heading text-[36px] md:text-6xl lg:text-[54px] font-bold text-white mb-8 leading-[1.5] text-left flex items-start">
            Your Gateway to Top
            Colleges in India & Abroad
          </h1>

          {/* Search Bar */}
          <div className="w-full mb-10 pl-0">
            <div className="relative max-w-[650px] bg-white rounded-full p-2 shadow-2xl flex items-center">
              <div className="pl-6 pr-3">
                <Search className="h-6 w-6 text-[#002B6B]" />
              </div>
              <input
                type="text"
                placeholder="Search college, exams, courses, and more.."
                className="flex-1 py-3 bg-transparent text-[#252641] placeholder:text-[#848d9b] text-base md:text-lg focus:outline-none"
              />
              <button className="bg-[#5b72ee] hover:bg-[#4a61dd] text-white px-8 py-3 rounded-full text-base font-medium transition-colors cursor-pointer">
                Search
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col max-w-[475px] sm:flex-row gap-3 w-full justify-start pl-0">
            <EnquiryForm
              trigger={
                <button className="flex-1 flex items-center justify-between px-8 py-4 cursor-pointer rounded-full bg-gradient-to-r from-[#5b72ee] to-[#a855f7] text-white font-[500] text-[16px] hover:shadow-xl transition-all group max-w-[320px] border-[3px] border-[rgba(255,255,255,0.44)]">
                  Enquire Now
                  <ArrowUpRight className="h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              }
            />
            <button className="flex-1 flex items-center justify-between px-8 py-4 cursor-pointer rounded-full bg-gradient-to-r from-[#29b9e7] to-[#5b72ee] text-white font-[500] text-[16px] hover:shadow-xl transition-all group max-w-[320px] border-[3px] border-[rgba(255,255,255,0.44)]">
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </div>
              <ArrowUpRight className="h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all cursor-pointer
              ${current === index
                ? "bg-[#5b72ee] ring-2 ring-white ring-offset-2 ring-offset-transparent shadow-lg"
                : "bg-white/50 hover:bg-white shadow-sm"
              }
            `}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
