"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const messages = [
    {
        name: "Sanjay Kumar Sahoo",
        title: "Managing Director, Regional Academy",
        image: "/about/sanjay_kumar_sahoo.jpeg",
        content: [
            "Education is the foundation of every individual's life and career. While courage and enthusiasm give us strength, it is knowledge that shapes our direction and leads us towards lasting success.",
            "With over 15 years in the education field and since founding Regional Academy in 2015, my journey has been full of learning — through mistakes, challenges, and achievements. Every experience has taught me how to serve students better, with honesty, responsibility, and dedication.",
            "I believe that with clear intentions, hard work, and strong faith, anything is possible. When your goals are true, the path always opens.",
            "Our priority is always our students and their future. We work with respect, care, and commitment — for every learner, every family, and every dream."
        ],
        greeting: "Message from the Managing Director:",
        closing: "Together, let us build meaningful success.",
        signoff: "Warm regards,",
    },
    {
        name: "Ankita Singh",
        title: "Director, Regional Academy",
        image: "/about/ankita_singh.jpeg",
        content: [
            "At Regional Academy, every student matters — not just as a learner, but as an individual with goals, challenges, and potential.",
            "We understand how confusing and demanding academic and career decisions can be. That is why our institution is built on honesty, responsibility, and genuine guidance. We strongly believe that no student should ever be misled or left without the right support.",
            "Our focus goes beyond admissions. We work to build confidence, clarity, and strong foundations for long-term success. Watching students overcome doubts and grow into capable individuals is what truly motivates our work.",
            "As Director, I remain personally involved in maintaining our standards, values, and ethics. My commitment is simple — to guide every student with transparency, sincerity, and their best interest at heart."
        ],
        greeting: "Message from the Director:",
        closing: "",
        signoff: "Warm regards,",
    }
]

// Create extended array with duplicates for infinite loop
const extendedMessages = [messages[messages.length - 1], ...messages, messages[0]]

export function CeoMessage() {
    const [currentIndex, setCurrentIndex] = useState(1) // Start at first real message (index 1)
    const [isTransitioning, setIsTransitioning] = useState(true)

    const nextMessage = () => {
        setIsTransitioning(true)
        setCurrentIndex((prev) => prev + 1)
    }

    const prevMessage = () => {
        setIsTransitioning(true)
        setCurrentIndex((prev) => prev - 1)
    }

    // Handle infinite loop by resetting position
    useEffect(() => {
        if (currentIndex === 0) {
            // We're at the duplicate last slide, jump to real last slide
            const timer = setTimeout(() => {
                setIsTransitioning(false)
                setCurrentIndex(messages.length)
            }, 700) // Match transition duration
            return () => clearTimeout(timer)
        } else if (currentIndex === extendedMessages.length - 1) {
            // We're at the duplicate first slide, jump to real first slide
            const timer = setTimeout(() => {
                setIsTransitioning(false)
                setCurrentIndex(1)
            }, 700) // Match transition duration
            return () => clearTimeout(timer)
        }
    }, [currentIndex])

    return (
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
            {/* Buttons Absolute Left/Right*/}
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
                <style jsx>{`
                    .carousel-track {
                        --slide-w: 92vw;
                        --gap: 1rem;
                    }
                    @media (min-width: 768px) {
                        .carousel-track {
                            --slide-w: 80vw;
                            --gap: 2rem;
                        }
                    }
                    @media (min-width: 1280px) {
                         .carousel-track {
                            --slide-w: 70vw; 
                         }
                    }
                `}</style>

                <div
                    className={`flex gap-4 md:gap-8 carousel-track ${isTransitioning ? 'transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]' : ''}`}
                    style={{
                        transform: `translateX(calc((100% - var(--slide-w)) / 2 - ${currentIndex} * (var(--slide-w) + var(--gap))))`
                    }}
                >
                    {extendedMessages.map((message, index) => {
                        const isActive = index === currentIndex
                        return (
                            <div
                                key={`message-${index}`}
                                className={`
                                    shrink-0 w-[92vw] md:w-[80vw] xl:w-[70vw] 
                                    transition-all duration-700
                                    ${isActive ? "scale-100 opacity-100 blur-0" : "scale-95 opacity-40 blur-[1px]"}
                                `}
                            >
                                <div className="grid grid-cols-2 gap-3 md:gap-12 items-center">
                                    {/* Image Side - Desktop: Right, Mobile: Right (Order 2) */}
                                    <div className="relative order-2 md:order-2 group">
                                        <div className="relative h-[240px] md:h-[500px] w-full rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl border-2 md:border-4 border-white transition-all duration-500">
                                            <Image
                                                src={message.image}
                                                alt={message.name}
                                                fill
                                                className="object-cover object-top"
                                                priority={isActive}
                                            />
                                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3 md:p-6 pt-10 md:pt-20">
                                                <p className="text-white font-bold text-xs md:text-xl line-clamp-1">{message.name}</p>
                                                <p className="text-white/80 text-[10px] md:text-sm line-clamp-1">{message.title}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Text Side - Desktop: Left, Mobile: Left (Order 1) */}
                                    <div className="order-1 md:order-1 relative w-full block">
                                        {/* Letter Paper */}
                                        <div
                                            className={`
                                                bg-[#fffdf5] w-full p-4 md:p-10 shadow-lg md:shadow-xl border border-stone-100 
                                                relative mx-auto 
                                                transition-transform duration-700 origin-center z-10
                                                ${isActive ? 'rotate-1 md:rotate-2 hover:rotate-0' : 'rotate-0'}
                                            `}
                                            style={{ fontFamily: 'var(--font-dancing), cursive' }}
                                        >
                                            <div className="text-stone-800 text-[10px] sm:text-xs md:text-xl space-y-2 md:space-y-4 leading-tight md:leading-relaxed">
                                                <p className="font-bold text-sm md:text-3xl text-primary/80 mb-2 md:mb-4 not-italic">
                                                    {message.greeting}
                                                </p>

                                                {message.content.map((paragraph, idx) => (
                                                    <p key={idx} className="line-clamp-4 md:line-clamp-none">{paragraph}</p>
                                                ))}

                                                <div className="pt-2 md:pt-6 mt-2 md:mt-4 border-t border-stone-200/50">
                                                    {message.closing && (
                                                        <p className="font-bold text-xs md:text-2xl">{message.closing}</p>
                                                    )}
                                                    <p className="text-stone-600">{message.signoff}</p>
                                                    {/* Scale signatures down */}
                                                    <div className="mt-1 md:mt-2">
                                                        <p className="font-heading font-bold text-xs md:text-lg not-italic text-primary">{message.name}</p>
                                                        <p className="text-[9px] md:text-sm font-sans text-muted-foreground not-italic">{message.title}</p>
                                                    </div>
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
