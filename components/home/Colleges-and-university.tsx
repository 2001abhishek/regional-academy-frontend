import { Download, Star } from "lucide-react"

export function CollegesSection() {
  const colleges = Array.from({ length: 6 }).map(() => ({
    name: "IIMA - Indian Institute Of Management",
    location: "Ahmedabad, Gujarat | UGC",
    duration: "2 Weeks",
    students: "156 Students",
    image: "/law-college-building-with-columns.jpg",
  }))

  return (
    <section className="py-16 bg-[#F9F9F9]">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-[28px] lg:text-[32px] font-bold text-[#252641]">
              Colleges & University’s
            </h2>
            <p className="text-[#848d9b] mt-1">
              Explore our Popular Colleges
            </p>
          </div>

          <button role="button" type="button" className="cursor-pointer border border-[#252641] hover:border-[#5B72EE] text-[#252641] px-6 py-2 rounded-full text-sm font-medium hover:bg-[#5B72EE] hover:text-white transition">
            All Colleges
          </button>
        </div>

        {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {colleges.map((item, index) => (
            <div
              key={index}
              className="group bg-white relative overflow-hidden rounded-xl border shadow-sm hover:shadow-md transition cursor-pointer"
            >
              {/* Image Wrapper */}
              <div className="relative overflow-hidden rounded-t-xl">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />

                {/* Download Button */}
                <button role="button" className="absolute top-4 left-4 cursor-pointer flex items-center gap-3 bg-[#2bb0f4] text-white text-[16px] font-medium px-3 py-2 rounded-[8px] shadow-md hover:bg-[#1fa4e3] transition">
                  <Download className="w-5 h-5" />
                  Download Brochure
                </button>

                {/* Optional Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition" />
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-[16px] text-gray-500 mb-1">
                  {item.location}
                </p>

                <h3 className="font-semibold text-[#252641] text-[20px] mb-3">
                  {item.name}
                </h3>

                <div className="flex items-center gap-4 text-[16px] text-gray-500 mb-3">
                  <span>⏱ {item.duration}</span>
                  <span>🎓 {item.students}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#5B72EE] text-[#5B72EE]"
                      />
                    ))}
                  </div>

                  <span className="text-sm font-medium text-[#252641]">
                    View More
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}