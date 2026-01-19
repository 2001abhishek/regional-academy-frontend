export function StatsSection() {
  const stats = [
    { value: "10K+", label: "Successful Admissions" },
    { value: "30+", label: "Cities Covered" },
    { value: "11+", label: "Years of Excellence" },
    { value: "500K+", label: "Education Counseling" },
  ]

  return (
    <section className="relative w-full">
      {/* Mobile/Tablet: Stacked 2x2 grid */}
      <div className="lg:hidden">
        <div className="grid grid-cols-2">
          {/* Top Left - Blue/Purple */}
          <div className="bg-gradient-to-r from-[#5b72ee] to-[#6b5ce7] py-6 sm:py-8 px-4 sm:px-6 text-center">
            <div className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              {stats[0].value}
            </div>
            <div className="text-xs sm:text-sm text-white/80 mt-1">
              {stats[0].label}
            </div>
          </div>
          {/* Top Right - Purple */}
          <div className="bg-gradient-to-r from-[#6b5ce7] to-[#5b72ee] py-6 sm:py-8 px-4 sm:px-6 text-center border-l border-white/20">
            <div className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              {stats[1].value}
            </div>
            <div className="text-xs sm:text-sm text-white/80 mt-1">
              {stats[1].label}
            </div>
          </div>
          {/* Bottom Left - Cyan */}
          <div className="bg-gradient-to-r from-[#29b9e7] to-[#25c3d4] py-6 sm:py-8 px-4 sm:px-6 text-center">
            <div className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              {stats[2].value}
            </div>
            <div className="text-xs sm:text-sm text-white/80 mt-1">
              {stats[2].label}
            </div>
          </div>
          {/* Bottom Right - Teal */}
          <div className="bg-gradient-to-r from-[#25c3d4] to-[#20c5d9] py-6 sm:py-8 px-4 sm:px-6 text-center border-l border-white/20">
            <div className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              {stats[3].value}
            </div>
            <div className="text-xs sm:text-sm text-white/80 mt-1">
              {stats[3].label}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: Two-tone horizontal layout */}
      <div className="hidden lg:flex w-full">
        {/* Left section - Blue/Purple gradient */}
        <div className="flex-1 bg-gradient-to-r from-[#5b72ee] to-[#6b5ce7] py-8">
          <div className="flex justify-end">
            <div className="flex items-center">
              {stats.slice(0, 2).map((stat, index) => (
                <div
                  key={index}
                  className={`text-center px-8 xl:px-12 ${index < 1 ? "border-r border-white/30" : ""
                    }`}
                >
                  <div className="font-heading text-4xl xl:text-5xl font-bold text-white">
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
                  className={`text-center px-8 xl:px-12 ${index < 1 ? "border-r border-white/30" : ""
                    }`}
                >
                  <div className="font-heading text-4xl xl:text-5xl font-bold text-white">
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
