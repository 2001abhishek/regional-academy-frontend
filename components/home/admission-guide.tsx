import Link from "next/link"
import { Button } from "@/components/ui/button"

export function AdmissionGuide() {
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
      href: "/compare-colleges",
      highlight: true,
    },
    {
      number: "03",
      title: "Application Process",
      description:
        "Submit applications, upload documents, and monitor your admission status from a unified dashboard.",
      buttonText: "Start Application",
      buttonVariant: "outline" as const,
      href: "/apply",
    },
    {
      number: "04",
      title: "Counselling & Admission",
      description:
        "Receive expert counselling, secure your seat, and complete admission formalities seamlessly.",
      buttonText: "Book Counselling",
      buttonVariant: "outline" as const,
      href: "/counselling",
    },
  ]

  return (
    <section className="relative pt-24 pb-36 bg-gradient-to-b from-[#eef2ff] via-white to-white overflow-hidden">
      {/* soft background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1200px] h-[450px] bg-primary/10 blur-[180px]" />

      <div className="relative max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold tracking-tight mb-4">
            Admission Guide
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your step-by-step journey to securing admission in top colleges
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`
                relative rounded-[36px]
                px-12 py-12
                min-h-[420px]
                flex flex-col justify-between
                bg-white/90 backdrop-blur-xl
                transition-all duration-500
                hover:-translate-y-4
                ${
                  step.highlight
                    ? "shadow-[0_60px_160px_-40px_rgba(99,102,241,0.55)]"
                    : "shadow-[0_30px_90px_-35px_rgba(0,0,0,0.22)]"
                }
              `}
            >
              {/* Step badge */}
              <div className="mb-8">
                <div
                  className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold
                    ${
                      step.highlight
                        ? "bg-primary text-white shadow-lg"
                        : "bg-primary/10 text-primary"
                    }
                  `}
                >
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-[22px] font-semibold mb-5 leading-snug">
                  {step.title}
                </h3>

                <p className="text-muted-foreground text-[16px] leading-relaxed max-w-[95%]">
                  {step.description}
                </p>
              </div>

              {/* CTA */}
              <Link href={step.href} className="mt-10">
                <Button
                  variant={step.buttonVariant}
                  className={`
                    w-full h-14 rounded-full text-base font-semibold transition-all
                    ${
                      step.buttonVariant === "outline"
                        ? "border-primary text-primary hover:bg-primary hover:text-white"
                        : "bg-primary text-white hover:bg-[var(--blue-hover)]"
                    }
                  `}
                >
                  {step.buttonText}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
