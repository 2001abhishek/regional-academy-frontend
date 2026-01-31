"use client"

import Image from "next/image"
import { Bell, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Subscribe() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="
            relative overflow-hidden rounded-[36px]
            min-h-[360px]
            bg-gradient-to-br
            from-[#1F2937]
            via-[#2E316A]
            to-[#8B5CF6]
            shadow-[0_20px_50px_rgba(79,108,255,0.25)]
          "
        >
          {/* Glow (unchanged) */}
          <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/30 blur-[160px]" />
          <div className="absolute -bottom-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#2E316A]/30 blur-[160px]" />

          {/* GRID */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-14 md:px-24 py-16">
            
            {/* LEFT CONTENT (UNCHANGED) */}
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur">
                <Bell className="h-4 w-4 text-[#C7D2FE]" />
                FREE Alerts
              </div>

              <h2 className="max-w-2xl text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
                Stay Ahead of Admissions & Results
              </h2>

              <p className="mt-4 max-w-2xl text-lg text-white/80">
                Get instant alerts on exams, application dates, counselling,
                cutoffs and results — delivered straight to your inbox.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Button
                  size="lg"
                  className="
                    h-14 px-9 rounded-xl
                    bg-[#8B5CF6] text-white font-semibold
                    shadow-[0_10px_30px_rgba(139,92,246,0.35)]
                    hover:shadow-[0_20px_60px_rgba(139,92,246,0.55)]
                    hover:bg-[#7C3AED]
                    transition-all
                  "
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Subscribe Now
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="
                    h-14 px-9 rounded-xl
                    border-white/30 text-white
                    bg-white/5 backdrop-blur
                    hover:bg-white/10
                    transition-all
                  "
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Brochure
                </Button>
              </div>

              <div className="mt-7 flex flex-wrap gap-8 text-sm text-white/75">
                <span>✓ Free alerts</span>
                <span>✓ No spam</span>
                <span>✓ Unsubscribe anytime</span>
              </div>
            </div>

            {/* RIGHT IMAGE – SIZE FIXED ONLY */}
            <div className="relative hidden lg:flex justify-end">
              <Image
                src="/Subscribe.svg"
                alt="Subscribe Illustration"
                width={360}
                height={300}
                priority
                className="object-contain"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
