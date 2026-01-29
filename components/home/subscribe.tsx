"use client"

import { useState } from "react"
import { Download, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SubscribeEmailModal } from "@/components/subscribe-email-modal/subscribe-email-modal"
import Image from "next/image"

export function Subscribe() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="py-16 pt-0 md:pt-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#5B72EE] via-[#7B5CE7] to-[#9B4CD9] overflow-hidden shadow-[0_40px_80px_-20px_rgba(99,102,241,0.5)]">

            {/* Glass Overlay */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center px-6 lg:px-14 py-10 gap-8">

              {/* LEFT CONTENT */}
              <div className="text-white max-w-xl z-10">
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 backdrop-blur">
                  <Bell className="w-4 h-4" />
                  FREE Alerts
                </div>

                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                  Stay Ahead of Admissions & Results
                </h2>

                <p className="text-white/90 text-sm md:text-base mb-6 leading-relaxed">
                  Get instant alerts on exams, courses, cutoffs, and top colleges —
                  delivered straight to your inbox.
                </p>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-white text-primary hover:bg-white/90 font-semibold px-7 py-5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition"
                  >
                    Subscribe Now
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-white/70 text-white bg-transparent hover:bg-white/10 px-7 py-5 rounded-full backdrop-blur gap-2"
                  >
                    <a
                      href="/download/ra_brochure.pdf"
                      download="Regional_Academy_Brochure.pdf"
                    >
                      <Download className="w-4 h-4" />
                      Download Brochure
                    </a>
                  </Button>
                </div>

                {/* Trust Points */}
                <div className="flex flex-wrap gap-4 text-sm text-white/80">
                  <span>✔ Free alerts</span>
                  <span>✔ No spam</span>
                  <span>✔ Unsubscribe anytime</span>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative flex justify-center lg:justify-end">
                
                {/* Glow */}
                <div className="absolute w-72 h-72 bg-white/20 blur-[80px] rounded-full" />

                <div className="relative w-full max-w-[320px] lg:max-w-[380px] animate-[float_6s_ease-in-out_infinite]">
                  <Image
                    src="/letter-box.png"
                    alt="Subscribe for updates illustration"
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
      </section>

      <SubscribeEmailModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />

      {/* Floating animation */}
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
    </>
  )
}
