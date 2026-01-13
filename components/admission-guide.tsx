export function AdmissionGuide() {
  const steps = [
    {
      number: "1",
      title: "Entrance Exam Preparation",
      description:
        "Prepare for competitive exams like JEE, NEET, CAT, etc. with our comprehensive study materials and mock tests.",
      buttonText: "View Exam Calender",
    },
    {
      number: "2",
      title: "College Selection",
      description:
        "Compare colleges based on rankings, placements, fees, and infrastructure to make an informed decision.",
      buttonText: "Compare Colleges",
    },
    {
      number: "3",
      title: "Application Process",
      description: "Complete online applications, submit required documents, and track your application status.",
      buttonText: "Start Application",
    },
    {
      number: "4",
      title: "Counselling & Admission",
      description: "Attend counseling sessions, secure your seat, and complete the admission formalities.",
      buttonText: "Book Counseling",
    },
  ]

  return (
    <section className="py-16 bg-[#5b72ee]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-3">Admission Guide</h2>
          <p className="text-white/80">Your step-by-step guide to securing admission in top colleges</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="font-heading text-8xl font-bold text-white/20 mb-4">{step.number}</div>
              <h3 className="font-heading text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-white/70 text-sm mb-6 leading-relaxed">{step.description}</p>
              <button className="bg-[#252641] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-[#1a1b30] transition-colors w-full">
                {step.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
