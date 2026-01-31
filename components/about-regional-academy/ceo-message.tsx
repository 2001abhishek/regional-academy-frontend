"use client"

import Image from "next/image"

export function CeoMessage() {
    return (
        <section className="py-16 md:py-24 bg-white relative">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image Side */}
                    <div className="relative order-2 md:order-2">
                        <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                            <Image
                                src="/about/sanjay_kumar_sahoo.jpeg"
                                alt="Sanjay Kumar Sahoo, CEO"
                                fill
                                className="object-cover object-top"
                            />
                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                                <p className="text-white font-bold text-xl">Sanjay Kumar Sahoo</p>
                                <p className="text-white/80 text-sm">CEO, Regional Academy</p>
                            </div>
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -z-10 top-10 -right-10 w-full h-full border-2 border-primary/20 rounded-2xl hidden md:block" />
                    </div>

                    {/* Text Side */}
                    <div className="order-1 md:order-1 relative w-full flex justify-center md:block">
                        {/* Letter Paper Container */}
                        <div
                            className="bg-[#fffdf5] w-full p-8 md:p-10 shadow-xl border border-stone-100 relative mx-auto md:mx-0 max-w-lg md:max-w-none rotate-1 md:rotate-2 hover:rotate-0 transition-transform duration-500 origin-center z-10"
                            style={{ fontFamily: 'var(--font-dancing), cursive' }}
                        >
                            <div className="text-stone-800 text-lg md:text-xl space-y-4 leading-relaxed">
                                <p className="font-bold text-2xl md:text-3xl text-primary/80 mb-4 not-italic">
                                    Dear Future Student,
                                </p>
                                <p>
                                    Before you set sail on your career journey, I urge you to once visit Regional Academy. Our doors are open, waiting to welcome you with personalized guidance and tailored solutions.
                                </p>
                                <p>
                                    At Regional Academy, we don't just map out careers; we sculpt them. Our team of experts is dedicated to understanding your aspirations, charting your course, and steering you toward success.
                                </p>
                                <p>
                                    So, before you take the plunge into the unknown, drop by Regional Academy. Let us be your compass in the sea of career possibilities.
                                </p>

                                <div className="pt-6 mt-4 border-t border-stone-200/50">
                                    <p className="font-bold text-xl md:text-2xl">See you soon!</p>
                                    <p className="text-stone-600">Warm regards,</p>
                                    <p className="mt-2 font-heading font-bold text-lg not-italic text-primary">Sanjay Kumar Sahoo</p>
                                    <p className="text-sm font-sans text-muted-foreground not-italic">CEO, Regional Academy</p>
                                </div>
                            </div>
                        </div>

                        {/* Backing paper effect for depth */}
                        <div className="absolute top-0 left-0 w-full h-full bg-white border border-stone-200 shadow-sm -rotate-2 scale-[1.02] -z-10 rounded-sm" />
                    </div>
                </div>
            </div>
        </section>
    )
}
