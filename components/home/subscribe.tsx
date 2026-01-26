"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SubscribeEmailModal } from "@/components/subscribe-email-modal/subscribe-email-modal"
import Image from "next/image"

export function Subscribe() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="py-16 pt-0 md:pt-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#5B72EE] via-[#7B5CE7] to-[#9B4CD9] overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center px-6 lg:px-12 py-5 md:py-2 gap-6">

              {/* LEFT CONTENT */}
              <div className="text-white max-w-xl z-10">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
                  Stay Ahead with Regular Alerts
                </h2>

                <p className="text-white/90 text-sm md:text-base mb-6 leading-relaxed">
                  Get exclusive updates, course information, and opportunities directly to your inbox. Sign up now!
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="default"
                    onClick={() => setIsModalOpen(true)}
                    className="bg-white text-primary hover:bg-white/90 font-semibold px-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    Subscribe Now
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="default"
                    className="border-2 border-white/80 text-white bg-transparent hover:bg-white/10 hover:text-white font-medium px-6 rounded-full backdrop-blur-sm transition-all gap-2"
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
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[320px] lg:max-w-[380px]">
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
    </>
  )
}
