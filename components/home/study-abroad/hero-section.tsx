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
                    >
                        {/* Dark Overlays for better text contrast */}
                        <div className="absolute inset-0 bg-black/40 lg:bg-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a3d]/90 via-[#1a0a3d]/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#1a0a3d]/80" />
                    </div>
                ))}
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full mx-auto px-6 md:px-12 lg:px-16 h-full flex flex-col justify-center items-center lg:items-end">
                <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-white/20">
                        <Globe className="w-4 h-4 text-[#f59e0b]" />
                        <span className="text-white text-sm font-medium">Study Abroad Program</span>
                    </div>

                    <h1 className="font-heading text-3xl md:text-5xl lg:text-[54px] font-bold text-white mb-6 md:mb-8 leading-tight lg:leading-[1.3]">
                        Your Global Education <br className="hidden md:block" />
                        Journey Starts Here
                    </h1>

                    <p className="text-white/80 text-base md:text-lg mb-6 max-w-xl">
                        Get expert guidance for admissions in top universities across USA, UK, Canada, Australia, Germany and more.
                    </p>

                    {/* Popular Countries */}
                    <div className="flex flex-wrap gap-2 mb-8 justify-center lg:justify-start">
                        {popularCountries.map((country) => (
                            <span
                                key={country}
                                className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-sm rounded-full border border-white/20 hover:bg-white/20 cursor-pointer transition-colors"
                            >
                                🌍 {country}
                            </span>
                        ))}
                    </div>

                    {/* Search Bar */}
                    <div className="w-full max-w-[650px] mb-8 md:mb-10">
                        <div className="relative bg-white rounded-2xl md:rounded-full p-1.5 md:p-2 shadow-2xl flex flex-col md:flex-row items-center gap-2">
                            <div className="hidden md:flex pl-4 pr-1">
                                <Search className="h-5 w-5 text-[#f59e0b]" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search universities, countries, courses..."
                                className="w-full flex-1 px-4 md:px-0 py-3 bg-transparent text-[#252641] placeholder:text-[#848d9b] text-sm md:text-base focus:outline-none"
                            />
                            <button className="w-full md:w-auto bg-gradient-to-r from-[#f59e0b] to-[#ef4444] hover:from-[#e08e06] hover:to-[#dc3535] text-white px-8 py-3 rounded-xl md:rounded-full text-base font-medium transition-all active:scale-95">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 w-full sm:w-auto justify-center lg:justify-start">
                        <EnquiryForm
                            trigger={
                                <button className="w-full sm:w-[240px] flex items-center justify-between px-5 py-4 cursor-pointer rounded-full bg-gradient-to-r from-[#f59e0b] to-[#ef4444] text-white font-medium text-base hover:shadow-xl transition-all group border-[3px] border-white/30 whitespace-nowrap">
                                    Get Free Counseling
                                    <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            }
                        />

                        <a
                            href="https://wa.me/918018980222?text=Hi%20Regional%20Academy!%20I%20am%20interested%20in%20studying%20abroad.%20Please%20guide%20me."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-[200px] flex items-center justify-between px-5 py-4 cursor-pointer rounded-full bg-gradient-to-r from-[#29b9e7] to-[#5b72ee] text-white font-medium text-base hover:shadow-xl transition-all group border-[3px] border-white/30"
                        >
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                WhatsApp
                            </div>
                            <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>

                        <a
                            href="/home"
                            className="w-full sm:w-[200px] flex items-center justify-between px-6 py-4 cursor-pointer rounded-full bg-white/10 backdrop-blur-sm text-white font-medium text-base hover:bg-white/20 transition-all group border-[3px] border-white/30"
                        >
                            <div className="flex items-center gap-2">
                                Study in India
                            </div>
                            <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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
                                ? "bg-[#f59e0b] w-6 md:w-8 ring-2 ring-white"
                                : "bg-white/50 hover:bg-white"
                            }
            `}
                    />
                ))}
            </div>
        </section>
    )
}
