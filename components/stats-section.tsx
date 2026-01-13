export function StatsSection() {
  const stats = [
    { value: "10K+", label: "Successful Admissions", bg: "white" },
    { value: "30+", label: "Cities Covered", bg: "white" },
    { value: "11+", label: "Years of Excellence", bg: "blue" },
    { value: "40K+", label: "Education Counseling", bg: "blue" },
  ]

  return (
    <section className="relative -mt-8 z-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex-1 min-w-[150px] max-w-[200px] py-6 px-4 text-center ${
                stat.bg === "blue" ? "bg-[#5b72ee] text-white" : "bg-white text-[#252641] shadow-lg"
              } ${index === 0 ? "rounded-l-lg" : ""} ${index === stats.length - 1 ? "rounded-r-lg" : ""}`}
            >
              <div
                className={`font-heading text-3xl md:text-4xl font-bold ${stat.bg === "blue" ? "text-white" : "text-[#252641]"}`}
              >
                {stat.value}
              </div>
              <div className={`text-sm mt-1 ${stat.bg === "blue" ? "text-white/80" : "text-[#848d9b]"}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
