"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export function AboutHero() {
    return (
        <section className="relative py-20 md:py-32 overflow-hidden border-b border-border">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/about/about-section-banner.png"
                    alt="About Regional Academy"
                    fill
                    className="object-cover blur-[2px]"
                    priority
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center text-white">
                <Badge className="mb-6 px-4 py-1.5 text-sm font-medium bg-white/10 text-white hover:bg-white/20 transition-colors border-white/20 backdrop-blur-sm">
                    Empowering Futures Since 2015
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary mb-6 leading-tight drop-shadow-md">
                    About <span className="text-primary-foreground">Regional Academy</span>
                </h1>
                <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-sm font-medium">
                    A trusted partner in shaping bright futures. We navigate your educational journey with personalized guidance and tailored solutions.
                </p>
            </div>
        </section>
    )
}
