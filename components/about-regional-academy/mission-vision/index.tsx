"use client"

import Image from "next/image"
import { Target, Lightbulb } from "lucide-react"

export function MissionVision() {
    return (
        <section className="py-8 md:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col gap-8 md:gap-24">

                    {/* Mission Card - Always Row */}
                    <div className="group relative flex flex-row items-center gap-3 md:gap-16">
                        {/* Illustration Side */}
                        <div className="w-1/2 relative">
                            <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-xl md:blur-3xl transform -translate-x-4 md:-translate-x-10 scale-90" />
                            <div className="relative z-10 p-2 md:p-4 transition-transform duration-500 group-hover:scale-105">
                                <Image
                                    src="/about/Business mission-bro.svg"
                                    alt="Our Mission Illustration"
                                    width={500}
                                    height={400}
                                    className="w-full h-auto drop-shadow-md md:drop-shadow-lg"
                                />
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="w-1/2 space-y-2 md:space-y-6">
                            <div className="inline-flex items-center gap-1 md:gap-2 px-2 py-1 md:px-4 md:py-2 bg-blue-50 text-blue-600 rounded-full text-[8px] md:text-sm font-semibold tracking-wide border border-blue-100">
                                <Target className="w-3 h-3 md:w-4 md:h-4" />
                                <span>OUR MISSION</span>
                            </div>

                            <h2 className="text-sm md:text-5xl font-heading font-bold text-slate-900 leading-tight">
                                Guiding Dreams to Reality with <span className="text-blue-600">Unparalleled Expertise!</span>
                            </h2>

                            <p className="text-[8px] md:text-lg text-slate-600 leading-tight md:leading-relaxed line-clamp-4 md:line-clamp-none">
                                At Regional Academy, our mission is to connect with aspiring students and parents, transforming educational aspirations into tangible realities. We are committed to providing comprehensive information about colleges and crafting budget-friendly plans.
                            </p>

                            {/* Decorative line */}
                            <div className="w-10 md:w-20 h-1 md:h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" />
                        </div>
                    </div>

                    {/* Vision Card - Always Row Reverse */}
                    <div className="group relative flex flex-row-reverse items-center gap-3 md:gap-16">
                        {/* Illustration Side */}
                        <div className="w-1/2 relative">
                            <div className="absolute inset-0 bg-emerald-100/50 rounded-full blur-xl md:blur-3xl transform translate-x-4 md:translate-x-10 scale-90" />
                            <div className="relative z-10 p-2 md:p-4 transition-transform duration-500 group-hover:scale-105">
                                <Image
                                    src="/about/House restyling-bro.svg"
                                    alt="Our Vision Illustration"
                                    width={500}
                                    height={400}
                                    className="w-full h-auto drop-shadow-md md:drop-shadow-lg"
                                />
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="w-1/2 space-y-2 md:space-y-6">
                            <div className="inline-flex items-center gap-1 md:gap-2 px-2 py-1 md:px-4 md:py-2 bg-emerald-50 text-emerald-600 rounded-full text-[8px] md:text-sm font-semibold tracking-wide border border-emerald-100">
                                <Lightbulb className="w-3 h-3 md:w-4 md:h-4" />
                                <span>OUR VISION</span>
                            </div>

                            <h2 className="text-sm md:text-5xl font-heading font-bold text-slate-900 leading-tight">
                                Igniting dreams, building paths, <span className="text-emerald-600">shaping futures together.</span>
                            </h2>

                            <p className="text-[8px] md:text-lg text-slate-600 leading-tight md:leading-relaxed line-clamp-4 md:line-clamp-none">
                                We envision a world where education is not just a destination, but a vibrant journey paved with empowered choices. We see every student as a spark ready to ignite, and ourselves as the guides illuminating the path.
                            </p>

                            {/* Decorative line */}
                            <div className="w-10 md:w-20 h-1 md:h-1.5 bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
