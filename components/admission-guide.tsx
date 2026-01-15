import { Button } from "@/components/ui/button"

export function AdmissionGuide() {
  const steps = [
    {
      number: "1",
      title: "Entrance Exam Preparation",
      description:
        "Prepare for competitive exams like JEE, NEET, CAT, etc. with our comprehensive study materials and mock tests.",
      buttonText: "View Exam Calender",
      buttonVariant: "outline" as const,
    },
    {
      number: "2",
      title: "College Selection",
      description:
        "Compare colleges based on rankings, placements, fees, and infrastructure to make an informed decision.",
      buttonText: "Compare Colleges",
      buttonVariant: "default" as const,
    },
    {
      number: "3",
      title: "Application Process",
      description: "Complete online applications, submit required documents, and track your application status.",
      buttonText: "Start Application",
      buttonVariant: "outline" as const,
    },
    {
      number: "4",
      title: "Counselling & Admission",
      description: "Attend counseling sessions, secure your seat, and complete the admission formalities.",
      buttonText: "Book Counseling",
      buttonVariant: "default" as const,
    },
  ]

  return (
    <section className="py-20 bg-[#f1f1f9]">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-[28px] lg:text-[32px] font-bold text-[#252641] mb-3">Admission Guide</h2>
          <p className="text-[#848d9b]">Your step-by-step guide to securing admission in top colleges</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              {/* Number with background */}
              <div className="relative mb-6">
                <div className="w-[80px] h-[80px] bg-[rgba(35,40,93,0.30)] rounded-[12px] flex items-center justify-center">
                  <span className="font-heading text-[92px] mb-[-15px] font-poppins font-bold text-[rgba(255,255,255,0.40)]">
                    {step.number}
                  </span>
                </div>
              </div>

              <h3 className="font-heading text-[20px] font-semibold text-[#252641] mb-3">{step.title}</h3>
              <p className="text-[#848d9b] text-[16px] mb-6 leading-relaxed min-h-[72px]">{step.description}</p>

              <Button role="button"
                variant={step.buttonVariant}
                className={`rounded-full px-8 py-5 h-auto cursor-pointer ${step.buttonVariant === "outline"
                    ? "border-[#5b72ee] text-[#5b72ee] hover:bg-[#5b72ee] hover:text-white"
                    : "bg-[#5b72ee] text-white hover:bg-[#4a61dd]"
                  }`}
              >
                {step.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
