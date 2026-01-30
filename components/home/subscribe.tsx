"use client"

import { useState } from "react"
import { Download, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SubscribeEmailModal } from "@/components/subscribe-email-modal/subscribe-email-modal"
import Image from "next/image"

// Trust points data
const TRUST_POINTS = ["Free alerts", "No spam", "Unsubscribe anytime"]

export function Subscribe() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section className="py-16 pt-0 md:pt-16">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Card Container */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#5B72EE] via-[#7B5CE7] to-[#9B4CD9] overflow-hidden shadow-[0_40px_80px_-20px_rgba(99,102,241,0.5)]">

          {/* Glass Overlay */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center px-6 lg:px-14 py-10 gap-8">

            {/* LEFT CONTENT */}
            <div className="text-white max-w-xl z-10 space-y-6">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-1.5 rounded-full text-sm font-semibold font-poppins backdrop-blur">
                <Bell className="w-4 h-4" />
                <span>FREE Alerts</span>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-heading font-bold leading-tight">
                  Stay Ahead of Admissions & Results
                </h2>

                <p className="text-white/90 text-sm md:text-base leading-relaxed font-poppins">
                  Get instant alerts on exams, courses, cutoffs, and top colleges —
                  delivered straight to your inbox.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-primary hover:bg-white/90 font-semibold h-12 md:h-14 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-poppins text-base"
                >
                  Subscribe Now
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-white/70 text-white bg-transparent hover:bg-white/10 h-12 md:h-14 px-8 rounded-full backdrop-blur gap-2 font-poppins text-base"
                >
                  <a href="/download/ra_brochure.pdf" download="Regional_Academy_Brochure.pdf">
                    <Download className="w-4 h-4" />
                    Download Brochure
                  </a>
                </Button>
              </div>

              {/* Trust Points */}
              <div className="flex flex-wrap gap-4 text-sm text-white/80 font-poppins">
                {TRUST_POINTS.map((point) => (
                  <span key={point} className="flex items-center gap-1">
                    ✔ {point}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Glow */}
              <div className="absolute w-72 h-72 bg-white/20 blur-[80px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

              <div className="relative w-full max-w-[320px] lg:max-w-[380px] animate-[float_6s_ease-in-out_infinite]">
                <Image
                  src="/letter-box.png"
                  alt="Subscribe for updates"
                  width={380}
                  height={240}
                  className="w-full h-auto object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <SubscribeEmailModal open={isModalOpen} onOpenChange={setIsModalOpen} />

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  )
}
