"use client"

import Image from "next/image"
import { Bell, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

// ✅ CORRECT IMPORT (named export + absolute path)
import { SubscribeEmailModal } from "@/components/subscribe-email-modal/subscribe-email-modal"
export default function Subscribe() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* SECTION */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="
            relative overflow-hidden rounded-[36px]
            min-h-[360px]
            bg-gradient-to-br
            from-gray-900
            via-indigo-950
            to-primary
            shadow-2xl
          ">
            {/* GLOWS */}
            <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-primary/30 blur-[160px]" />
            <div className="absolute -bottom-24 -left-24 h-[420px] w-[420px] rounded-full bg-indigo-900/40 blur-[160px]" />

            {/* GRID */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12 px-6 py-10 md:px-12 lg:px-24 md:py-16">

              {/* LEFT */}
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="mb-6 lg:mb-7 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 lg:px-5 lg:py-2 text-sm font-medium text-white backdrop-blur border border-white/10">
                  <Bell className="h-4 w-4 text-indigo-200" />
                  FREE Alerts
                </div>

                <h2 className="max-w-2xl text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white leading-tight">
                  Stay Ahead of Admissions & Results
                </h2>

                <p className="mt-4 max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
                  Get instant alerts on exams, application dates, counselling, cutoffs and results - delivered straight to your inbox.
                </p>

                <div className="mt-8 lg:mt-9 flex flex-col sm:flex-row w-full sm:w-auto items-center gap-4">

                  {/* ✅ SUBSCRIBE BUTTON (opens modal) - Full width on mobile */}
                  <Button
                    size="lg"
                    onClick={() => setOpen(true)}
                    className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-xl font-semibold shadow-lg shadow-primary/25"
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Subscribe Now
                  </Button>

                  {/* ✅ DOWNLOAD BROCHURE (restored) - Full width on mobile */}
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-xl border-white/20 text-white bg-white/5 hover:bg-white/10 hover:text-white"
                  >
                    <a
                      href="/download/ra_brochure.pdf"
                      download="Regional_Academy_Brochure.pdf"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download Brochure
                    </a>
                  </Button>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-y-3 gap-x-6 lg:gap-x-8 text-sm text-white/70 font-medium">
                  <span className="flex items-center justify-center gap-1">✓ Free alerts</span>
                  <span className="flex items-center justify-center gap-1">✓ No spam</span>
                  <span className="flex items-center justify-center gap-1">✓ Unsubscribe anytime</span>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative hidden lg:flex justify-end items-center">
                {/* Using a relative container for better image control */}
                <div className="relative w-[360px] h-[300px]">
                  <Image
                    src="/Subscribe.svg"
                    alt="Subscribe Illustration"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ MODAL WIRED PROPERLY */}
      <SubscribeEmailModal
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}
