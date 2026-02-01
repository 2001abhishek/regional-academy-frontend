"use client"

import Image from "next/image"

export function AboutHero() {
    return (
        <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden border-b border-white/10">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/about/about-section-banner.png"
                    alt="About Regional Academy"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Gradient Overlay for better text readability and premium feel */}
                <div className="absolute inset-0 bg-gradient-to-b  via-slate-900/70 to-slate-900/90" />
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
              

                {/* Main Heading */}
                <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6 leading-tight tracking-tight drop-shadow-xl">
                    About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Regional Academy</span>
                </h1>

                {/* Description */}
                <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                    A trusted partner in shaping bright futures. We navigate your educational journey with <span className="text-white font-medium">personalized guidance</span> and <span className="text-white font-medium">tailored solutions</span>.
                </p>
            </div>
        </section>
    )
}
