export function StatsSection() {
  const stats = [
    { value: "10K+", label: "Successful Admissions" },
    { value: "30+", label: "Cities Covered" },
    { value: "11+", label: "Years of Excellence" },
    { value: "500K+", label: "Education Counseling" },
  ]

  return (
    <section className="relative w-full">
      {/* Full-width gradient background */}
      <div className="flex w-full">
        {/* Left section - Blue/Purple gradient */}
        <div className="flex-1 bg-gradient-to-r from-[#5b72ee] to-[#6b5ce7] py-8">
          <div className="flex justify-end">
            <div className="flex items-center">
              {stats.slice(0, 2).map((stat, index) => (
                <div
                  key={index}
                  className={`text-center px-12 ${index < 1 ? "border-r border-white/30" : ""
                    }`}
                >
                  <div className="font-heading text-4xl md:text-5xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/80 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right section - Cyan/Teal gradient */}
        <div className="flex-1 bg-gradient-to-r from-[#29b9e7] to-[#20c5d9] py-8">
          <div className="flex justify-start">
            <div className="flex items-center">
              {stats.slice(2, 4).map((stat, index) => (
                <div
                  key={index}
                  className={`text-center px-12 ${index < 1 ? "border-r border-white/30" : ""
                    }`}
                >
                  <div className="font-heading text-4xl md:text-5xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/80 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
