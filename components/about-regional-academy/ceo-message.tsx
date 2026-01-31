"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const messages = [
    {
        name: "Sanjay Kumar Sahoo",
        title: "CEO, Regional Academy",
        image: "/about/sanjay_kumar_sahoo.jpeg",
        content: [
            "Before you set sail on your career journey, I urge you to once visit Regional Academy. Our doors are open, waiting to welcome you with personalized guidance and tailored solutions.",
            "At Regional Academy, we don't just map out careers; we sculpt them. Our team of experts is dedicated to understanding your aspirations, charting your course, and steering you toward success.",
            "So, before you take the plunge into the unknown, drop by Regional Academy. Let us be your compass in the sea of career possibilities."
        ],
        greeting: "Dear Future Student,",
        closing: "See you soon!",
        signoff: "Warm regards,"
    },
    {
        name: "Ankita Singh",
        title: "Managing Director, Regional Academy",
        image: "/about/ankita_singh.jpeg",
        content: [
            "Your career is more than just a destination—it’s a journey shaped by the right decisions at the right time. At Regional Academy, we believe every student deserves clarity, confidence, and direction before taking the next big step.",
            "I warmly invite you to visit Regional Academy and experience our student-first approach. We take the time to listen, understand your goals, and provide guidance that is practical, personalized, and future-ready.",
            "Our mission is simple: to empower you with the right knowledge and mentorship so you can move forward with confidence. Before you make a life-changing choice, let us help you see the bigger picture.",
            "We look forward to welcoming you soon."
        ],
        greeting: "Dear Future Student,",
        closing: "",
        signoff: "Warm regards,"
    }
]

export function CeoMessage() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const currentMessage = messages[currentIndex]

    const nextMessage = () => {
        setCurrentIndex((prev) => (prev + 1) % messages.length)
    }

    const prevMessage = () => {
        setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length)
    }

    return (
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
            {/* Buttons Absolute Left/Right - Outside the slider */}
            <button
                onClick={prevMessage}
                className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 border border-black/10 backdrop-blur-md shadow-lg transition-all text-stone-800 hover:scale-110"
                aria-label="Previous"
            >
                <ChevronLeft className="h-6 w-6" />
            </button>
            <button
                onClick={nextMessage}
                className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 border border-black/10 backdrop-blur-md shadow-lg transition-all text-stone-800 hover:scale-110"
                aria-label="Next"
            >
                <ChevronRight className="h-6 w-6" />
            </button>

            <div className="w-full">
                {/* 
                   Logic for centering centered slide:
                   Screen Center = 50vw
                   Slide Center = 50% of slide width
                   We want Active Slide Center to align with Screen Center.
                   
                   Using a simplified approach:
                   Item Width: 85vw (mobile) -> 80vw (desktop)
                   Gap: 32px (2rem)
                   
                   Base Offset to center the first item: (100vw - ItemWidth) / 2
                   Shift per index: -(ItemWidth + Gap)
                */}
                {/* Media query adjustment for desktop in style prop is tricky, 
                    so we'll use a CSS variable or consistent sizing that works well. 
                    Let's use a dynamic logic via standard tailwind classes where possible, 
                    but transform requires precise calc. 
                    
                    Better approach for responsiveness:
                    Use a CSS variable for Slide Width `--slide-w`.
                    Mobile: 90vw. Desktop: 70vw (max-w-6xl approx).
                */}
                <style jsx>{`
                    .carousel-track {
                        --slide-w: 90vw;
                        --gap: 2rem;
                    }
                    @media (min-width: 768px) {
                        .carousel-track {
                            --slide-w: 80vw;
                        }
                    }
                    @media (min-width: 1280px) {
                         .carousel-track {
                            --slide-w: 70vw; 
                         }
                    }
                `}</style>

                <div
                    className="flex gap-8 carousel-track transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                    style={{
                        transform: `translateX(calc((100% - var(--slide-w)) / 2 - ${currentIndex} * (var(--slide-w) + var(--gap))))`
                    }}
                >
                    {messages.map((message, index) => {
                        const isActive = index === currentIndex
                        return (
                            <div
                                key={index}
                                className={`
                                    shrink-0 w-[90vw] md:w-[80vw] xl:w-[70vw] 
                                    transition-all duration-700
                                    ${isActive ? "scale-100 opacity-100 blur-0" : "scale-95 opacity-40 blur-[1px]"}
                                `}
                            >
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    {/* Image Side */}
                                    <div className="relative order-2 md:order-2 group">
                                        <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white transition-all duration-500">
                                            <Image
                                                src={message.image}
                                                alt={message.name}
                                                fill
                                                className="object-cover object-top"
                                                priority={isActive}
                                            />
                                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                                                <p className="text-white font-bold text-xl">{message.name}</p>
                                                <p className="text-white/80 text-sm">{message.title}</p>
                                            </div>
                                        </div>
                                        {/* Decorative Element - only on active */}
                                        <div className={`absolute -z-10 top-10 -right-10 w-full h-full border-2 border-primary/20 rounded-2xl hidden md:block transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                                    </div>

                                    {/* Text Side */}
                                    <div className="order-1 md:order-1 relative w-full flex justify-center md:block">
                                        {/* Letter Paper Container */}
                                        <div
                                            className={`
                                                bg-[#fffdf5] w-full p-8 md:p-10 shadow-xl border border-stone-100 
                                                relative mx-auto md:mx-0 max-w-lg md:max-w-none 
                                                transition-transform duration-700 origin-center z-10
                                                ${isActive ? 'rotate-1 md:rotate-2 hover:rotate-0' : 'rotate-0'}
                                            `}
                                            style={{ fontFamily: 'var(--font-dancing), cursive' }}
                                        >
                                            <div className="text-stone-800 text-lg md:text-xl space-y-4 leading-relaxed">
                                                <p className="font-bold text-2xl md:text-3xl text-primary/80 mb-4 not-italic">
                                                    {message.greeting}
                                                </p>

                                                {message.content.map((paragraph, idx) => (
                                                    <p key={idx}>{paragraph}</p>
                                                ))}

                                                <div className="pt-6 mt-4 border-t border-stone-200/50">
                                                    {message.closing && (
                                                        <p className="font-bold text-xl md:text-2xl">{message.closing}</p>
                                                    )}
                                                    <p className="text-stone-600">{message.signoff}</p>
                                                    <p className="mt-2 font-heading font-bold text-lg not-italic text-primary">{message.name}</p>
                                                    <p className="text-sm font-sans text-muted-foreground not-italic">{message.title}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Backing paper effect */}
                                        <div className={`absolute top-0 left-0 w-full h-full bg-white border border-stone-200 shadow-sm -rotate-2 scale-[1.02] -z-10 rounded-sm transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
