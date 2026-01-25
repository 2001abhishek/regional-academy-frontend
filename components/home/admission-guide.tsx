import Link from "next/link"
import { Button } from "@/components/ui/button"
export function AdmissionGuide() {
  const steps = [
    {
      number: "1",
      title: "Entrance Exam Preparation",
      description:
        "Prepare for competitive exams like JEE, NEET, CAT, etc. with our comprehensive study materials and mock tests.",
      buttonText: "View Exam Calendar",
      buttonVariant: "outline" as const,
      href: "/exams",
    },
    {
      number: "2",
      title: "College Selection",
      description:
        "Compare colleges based on rankings, placements, fees, and infrastructure to make an informed decision.",
      buttonText: "Compare Colleges",
      buttonVariant: "default" as const,
      href: "/compare-colleges",
    },
    {
      number: "3",
      title: "Application Process",
      description:
        "Complete online applications, submit required documents, and track your application status.",
      buttonText: "Start Application",
      buttonVariant: "outline" as const,
      href: "/apply",
    },
    {
      number: "4",
      title: "Counselling & Admission",
      description:
        "Attend counseling sessions, secure your seat, and complete the admission formalities.",
      buttonText: "Book Counseling",
      buttonVariant: "default" as const,
      href: "/counselling",
    },
  ]
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-foreground mb-3">Admission Guide</h2>
          <p className="text-muted-foreground">
            Your step-by-step guide to securing admission in top colleges
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center h-full"
            >
              {/* Number */}
              <div className="relative mb-6">
                <div className="w-[80px] h-[80px] bg-[var(--deep-blue)]/30 rounded-[12px] flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="font-heading text-[92px] mb-[-15px] font-poppins font-bold text-white/40"
                  >
                    {step.number}
                  </span>
                </div>
              </div>
              <h3 className="font-heading text-[20px] font-semibold text-foreground mb-3">
                {step.title}
              </h3>

              <p className="text-muted-foreground text-[16px] mb-6 leading-relaxed flex-grow">
                {step.description}
              </p>

              {/* Button with Link */}
              <Link href={step.href} className="w-full max-w-[200px]">
                <Button
                  variant={step.buttonVariant}
                  className={`rounded-[10px] px-8 py-3 h-auto cursor-pointer w-full
                    ${
                      step.buttonVariant === "outline"
                        ? "border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                        : "bg-primary text-primary-foreground hover:bg-[var(--blue-hover)]"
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
