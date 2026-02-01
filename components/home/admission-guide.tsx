"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

import { EnquiryForm } from "@/components/enquiry-form"

/* ---------------- DATA ---------------- */

const steps = [
  {
    number: "01",
    title: "Entrance Exam Preparation",
    description:
      "Build strong fundamentals with structured study plans, mock tests, and expert-curated learning resources.",
    buttonText: "View Exam Calendar",
    buttonVariant: "outline" as const,
    href: "/exams",
  },
  {
    number: "02",
    title: "College Selection",
    description:
      "Compare colleges intelligently using rankings, placements, fees, and infrastructure insights.",
    buttonText: "Compare Colleges",
    buttonVariant: "default" as const,
    href: "#compare-colleges",
    highlight: true,
  },
  {
    number: "03",
    title: "Application Process",
    description:
      "Submit applications, upload documents, and monitor your admission status from a unified dashboard.",
    buttonText: "Start Application",
    buttonVariant: "outline" as const,
    href: "/enquiry-form", // Kept for reference, but handled specifically in render
  },
  {
    number: "04",
    title: "Counselling & Admission",
    description:
      "Receive expert counselling, secure your seat, and complete admission formalities seamlessly.",
    buttonText: "Book Counselling",
    buttonVariant: "outline" as const,
    href: "/get-free-counselling",
  },
]

/* ---------------- COMPONENT ---------------- */

export function AdmissionGuide() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  })

  return (
    <section
      ref={containerRef}
      className="relative py-6 md:py-8 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, var(--light-lavender), var(--muted))",
      }}
    >
      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-4 text-center mb-4">
        <h2 className="font-heading font-bold text-[26px] sm:text-[32px] md:text-[38px] lg:text-[50px] tracking-tight">
          <span className="text-foreground">Admission</span>{" "}
          <span className="text-primary">Procedure</span>
        </h2>

        <p className="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] text-muted-foreground font-poppins max-w-3xl mx-auto">
          Your step-by-step journey to securing admission in top colleges
        </p>
      </div>

      {/* ================= MOBILE (STACKED) ================= */}
      <div className="block md:hidden px-4 space-y-4">
        {steps.map((step) => (
          <Card
            key={step.number}
            className="border-0 rounded-[24px] p-5 bg-card/95 backdrop-blur-xl"
          >
            <CardContent className="p-0 mb-3">
              <div className="w-10 h-10 rounded-xl flex flex-col items-center justify-center bg-primary/10 text-primary">
                <span className="text-[9px] font-poppins tracking-widest">
                  STEP
                </span>
                <span className="text-[14px] font-heading font-bold">
                  {step.number}
                </span>
              </div>
            </CardContent>

            <h3 className="text-[15px] font-heading font-semibold mb-1">
              {step.title}
            </h3>

            <p className="text-[13.5px] font-poppins text-muted-foreground leading-relaxed">
              {step.description}
            </p>

            <CardFooter className="p-0 mt-3">
              {step.number === "03" ? (
                <EnquiryForm
                  trigger={
                    <Button
                      variant={step.buttonVariant}
                      className="w-full h-10 rounded-full text-[13.5px] font-semibold"
                    >
                      {step.buttonText}
                    </Button>
                  }
                />
              ) : (
                <Link href={step.href} className="w-full">
                  <Button
                    variant={step.buttonVariant}
                    className="w-full h-10 rounded-full text-[13.5px] font-semibold"
                  >
                    {step.buttonText}
                  </Button>
                </Link>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* ================= DESKTOP / TABLET (ANIMATED) ================= */}
      <div className="hidden md:block relative min-h-[65vh]">
        <div className="sticky top-12 h-[380px] flex items-center justify-center">
          {steps.map((step, index) => {
            const xPositions = [-520, -175, 175, 520]

            const x = useTransform(
              scrollYProgress,
              [0.02, 0.22],
              [0, xPositions[index]]
            )

            const scale = useTransform(
              scrollYProgress,
              [0, 0.2],
              [1 - index * 0.04, 1]
            )

            return (
              <motion.div
                key={step.number}
                style={{ x, scale, zIndex: 10 - index }}
                className="absolute w-[360px]"
              >
                <Card
                  className="
                    border-0 rounded-[28px]
                    p-6 min-h-[380px]
                    flex flex-col justify-between
                    bg-card/95 backdrop-blur-xl
                  "
                >
                  <CardContent className="p-0 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center
                        ${step.highlight
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary"
                        }`}
                    >
                      <span className="text-[9px] tracking-widest font-poppins">
                        STEP
                      </span>
                      <span className="font-heading font-bold text-[15px]">
                        {step.number}
                      </span>
                    </div>
                  </CardContent>

                  <div className="flex-1">
                    <h3 className="text-lg font-heading font-semibold mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[14px] font-poppins text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <CardFooter className="p-0 mt-4">
                    {step.number === "03" ? (
                      <EnquiryForm
                        trigger={
                          <Button
                            variant={step.buttonVariant}
                            className="w-full h-11 rounded-full font-semibold text-sm"
                          >
                            {step.buttonText}
                          </Button>
                        }
                      />
                    ) : (
                      <Link href={step.href} className="w-full">
                        <Button
                          variant={step.buttonVariant}
                          className="w-full h-11 rounded-full font-semibold text-sm"
                        >
                          {step.buttonText}
                        </Button>
                      </Link>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
