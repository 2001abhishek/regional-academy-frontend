import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

// Step data with type-safe button variants
const steps = [
  {
    number: "01",
    title: "Entrance Exam Preparation",
    description: "Build strong fundamentals with structured study plans, mock tests, and expert-curated learning resources.",
    buttonText: "View Exam Calendar",
    buttonVariant: "outline" as const,
    href: "/exams",
  },
  {
    number: "02",
    title: "College Selection",
    description: "Compare colleges intelligently using rankings, placements, fees, and infrastructure insights.",
    buttonText: "Compare Colleges",
    buttonVariant: "default" as const,
    href: "/compare-colleges",
    highlight: true,
  },
  {
    number: "03",
    title: "Application Process",
    description: "Submit applications, upload documents, and monitor your admission status from a unified dashboard.",
    buttonText: "Start Application",
    buttonVariant: "outline" as const,
    href: "/apply",
  },
  {
    number: "04",
    title: "Counselling & Admission",
    description: "Receive expert counselling, secure your seat, and complete admission formalities seamlessly.",
    buttonText: "Book Counselling",
    buttonVariant: "outline" as const,
    href: "/counselling",
  },
]

export function AdmissionGuide() {
  return (
    <section
      className="relative py-16 md:py-24 lg:pt-24 lg:pb-36 overflow-hidden"
      style={{ background: "linear-gradient(to bottom, var(--muted), white, white)" }}
    >
      {/* Soft background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] lg:w-[1200px] h-[300px] lg:h-[450px] bg-primary/10 blur-[120px] lg:blur-[180px]" />

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3 md:mb-4 text-foreground font-heading">
            Admission Guide
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto font-poppins">
            Your step-by-step journey to securing admission in top colleges
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-16">
          {steps.map((step, index) => (
            <Card
              key={index}
              className={`
                relative border-0 rounded-[24px] md:rounded-[36px]
                p-6 md:p-8 lg:px-12 lg:py-12
                min-h-[320px] md:min-h-[380px] lg:min-h-[420px]
                flex flex-col justify-between
                bg-card/90 backdrop-blur-xl
                transition-all duration-500
                hover:-translate-y-2 md:hover:-translate-y-4
              `}
              style={{
                boxShadow: step.highlight
                  ? "var(--shadow-card-highlight)"
                  : "var(--shadow-card)"
              }}
            >
              {/* Step Badge */}
              <CardContent className="p-0 mb-6 md:mb-8">
                <div
                  className={`
                    w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl 
                    flex items-center justify-center 
                    text-base md:text-lg font-bold
                    ${step.highlight
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-primary/10 text-primary"
                    }
                  `}
                >
                  {step.number}
                </div>
              </CardContent>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-lg md:text-xl lg:text-[22px] font-semibold mb-3 md:mb-5 leading-snug text-foreground font-heading">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed font-poppins">
                  {step.description}
                </p>
              </div>

              {/* CTA Button */}
              <CardFooter className="p-0 mt-6 md:mt-10">
                <Link href={step.href} className="w-full">
                  <Button
                    variant={step.buttonVariant}
                    className="w-full h-12 md:h-14 rounded-full text-sm md:text-base font-semibold"
                  >
                    {step.buttonText}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
