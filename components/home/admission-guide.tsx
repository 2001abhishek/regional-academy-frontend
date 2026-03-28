"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

import { EnquiryForm } from "@/components/enquiry-form"
import { Category } from "@/lib/api/categories"
import { CategoryCourse } from "@/lib/api/category-courses"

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

export function AdmissionGuide({ 
  initialCategories, 
  initialCourses 
}: { 
  initialCategories?: Category[], 
  initialCourses?: CategoryCourse[] 
}) {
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
      <div className="max-w-[1400px] mx-auto px-4 text-center mb-8 md:mb-12">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight">
          <span className="text-foreground">Admission</span>{" "}
          <span className="text-primary">Procedure</span>
        </h2>

        <p className="mt-2 text-sm md:text-base text-muted-foreground font-poppins max-w-3xl mx-auto">
          Your step-by-step journey to securing admission in top colleges
        </p>
      </div>

      {/* ================= MOBILE (STACKED) ================= */}
      <div className="block md:hidden px-4 space-y-4">
        {steps.map((step) => (
          <StepCard key={step.number} step={step} className="rounded-3xl" />
        ))}
      </div>

      {/* ================= DESKTOP / TABLET (ANIMATED) ================= */}
      <div className="hidden md:block relative min-h-[65vh]">
        <div className="sticky top-20 h-[400px] flex items-center justify-center">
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
                <StepCard
                  step={step}
                  className="rounded-[28px] min-h-[380px] shadow-lg"
                  initialCategories={initialCategories}
                  initialCourses={initialCourses}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function StepCard({ 
  step, 
  className,
  initialCategories,
  initialCourses
}: { 
  step: typeof steps[0], 
  className?: string,
  initialCategories?: Category[],
  initialCourses?: CategoryCourse[]
}) {
  const isApplication = step.number === "03"

  const ActionButton = (
    <Button
      variant={step.buttonVariant}
      className="w-full h-10 md:h-11 rounded-full text-sm font-semibold transition-transform active:scale-95"
    >
      {step.buttonText}
    </Button>
  )

  return (
    <Card
      className={cn(
        "border-0 p-6 flex flex-col justify-between bg-card/95 backdrop-blur-xl transition-colors hover:bg-card/100",
        className
      )}
    >
      <CardContent className="p-0 mb-4">
        <div
          className={cn(
            "w-11 h-11 rounded-xl flex flex-col items-center justify-center transition-colors",
            step.highlight
              ? "bg-primary text-primary-foreground"
              : "bg-primary/10 text-primary"
          )}
        >
          <span className="text-[9px] tracking-widest font-poppins">
            STEP
          </span>
          <span className="font-heading font-bold text-[15px]">
            {step.number}
          </span>
        </div>
      </CardContent>

      <div className="flex-1 space-y-2">
        <h3 className="text-lg font-heading font-semibold">
          {step.title}
        </h3>
        <p className="text-sm font-poppins text-muted-foreground leading-relaxed">
          {step.description}
        </p>
      </div>

      <CardFooter className="p-0 mt-6">
        {isApplication ? (
          <EnquiryForm 
            trigger={ActionButton} 
            initialCategories={initialCategories}
            initialCourses={initialCourses}
          />
        ) : (
          <Link href={step.href} className="w-full">
            {ActionButton}
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}
