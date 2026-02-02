"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Search, Globe } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";

const heroImages = [
    "/study-abroad/hero/hero-1.png",
    "/study-abroad/hero/hero-2.png",
    "/study-abroad/hero/hero-3.png",
];

export function StudyAbroadHero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const popularCountries = ["USA", "UK", "Canada", "Australia", "Germany"];

    return (
        <section className="relative h-[650px] md:h-[700px] lg:h-[750px] overflow-hidden flex items-center">
            {/* Background Images */}
            <div className="absolute inset-0 z-0">
                {heroImages.map((img, index) => (
                    <div
                        key={index}
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-in-out"
                        style={{
                            backgroundImage: `url('${img}')`,
                            transform: `translateX(${(index - current) * 100}%)`,
                        }}
                    />
                ))}

                {/* Fixed Dark Overlays - Stay in place while images slide */}
                <div className="absolute inset-0 bg-black/40 lg:bg-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--overlay-dark)]/90 via-[var(--overlay-dark)]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[var(--overlay-dark)]/80 pointer-events-none" />
            </div>


            {/* Content Container */}
            <div className="relative z-10 w-full mx-auto px-6 md:px-12 lg:px-16 h-full flex flex-col justify-end md:justify-center items-center lg:items-end pb-8 md:pb-0">
                <div className="w-full lg:w-[55%] mb-10 md:mb-0 flex flex-col items-center lg:items-start text-center lg:text-left">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--study-abroad-primary)] to-[var(--study-abroad-secondary)] px-4 py-2 rounded-full mb-4 text-white text-sm font-medium shadow-lg">
                        <Globe className="w-4 h-4" />
                        <span>Study Abroad Program</span>
                    </div>

                    <h1 className="font-heading text-3xl md:text-5xl lg:text-[54px] font-bold text-white mb-6 md:mb-8 leading-tight lg:leading-[1.3]">
                        Your Global Education <br className="hidden md:block" />
                        Journey Starts Here
                    </h1>

                    {/* Search Bar - Mobile simplified, Desktop with button */}
                    <div className="w-full max-w-[650px] mb-6 md:mb-10">
                        <div className="relative bg-card rounded-full p-1.5 md:p-2 shadow-2xl flex items-center gap-2">
                            <div className="flex pl-4 pr-1">
                                <Search className="h-5 w-5 text-[var(--study-abroad-primary)]" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search universities, countries, courses..."
                                className="w-full flex-1 px-2 md:px-0 py-3 bg-transparent text-foreground placeholder:text-muted-foreground text-sm md:text-base focus:outline-none"
                            />
                            <button className="hidden md:block bg-gradient-to-r from-[var(--study-abroad-primary)] to-[var(--study-abroad-secondary)] hover:opacity-90 text-white px-8 py-3 rounded-full text-base font-medium transition-all active:scale-95">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* CTA Buttons - Responsive: Circular icons on mobile, Pill buttons on desktop */}
                    <div className="flex flex-row gap-6 md:gap-4 w-full max-w-[650px] justify-center">
                        <EnquiryForm
                            trigger={
                                <button className="flex items-center justify-center md:justify-between gap-1.5 md:gap-2 flex-1 md:flex-none md:w-[240px] px-4 py-2.5 md:px-7 md:py-4 cursor-pointer group rounded-full bg-gradient-to-r from-[var(--chart-5)] to-destructive border-[1.5px] md:border-[3px] border-white/30 shadow-lg hover:shadow-xl transition-all active:scale-95">
                                    <span className="text-white font-semibold md:font-medium text-xs md:text-base whitespace-nowrap">Free Counseling</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 md:h-5 md:w-5 text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            }
                        />

                        <a
                            href="/home"
                            className="flex items-center justify-center md:justify-between gap-1.5 md:gap-2 flex-1 md:flex-none md:w-[240px] px-4 py-2.5 md:px-7 md:py-4 cursor-pointer group rounded-full bg-white/15 backdrop-blur-sm border-[1.5px] md:border-[3px] border-white/30 hover:bg-white/25 transition-all active:scale-95 shadow-lg"
                        >
                            <div className="flex items-center gap-1.5 md:gap-2">
                                <svg className="w-3.5 h-3.5 md:w-5 md:h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                                </svg>
                                <span className="text-white font-semibold md:font-medium text-xs md:text-base whitespace-nowrap">Study in India</span>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 md:h-5 md:w-5 text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Carousel Dots */}
            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all 
              ${current === index
                                ? "bg-[var(--study-abroad-primary)] w-6 md:w-8 ring-2 ring-white"
                                : "bg-white/50 hover:bg-white"
                            }
            `}
                    />
                ))}
            </div>
        </section>
    )
}
