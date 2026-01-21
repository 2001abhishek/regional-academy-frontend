import { Download, Star, MapPin } from "lucide-react"

export function ForeignUniversities() {
    const universities = [
        {
            name: "Harvard University",
            location: "Cambridge, MA | USA",
            ranking: "#1 World Ranking",
            students: "23,731 Students",
            image: "/study-abroad/college-university/harvard.png",
            country: "🇺🇸",
        },
        {
            name: "University of Oxford",
            location: "Oxford | United Kingdom",
            ranking: "#2 World Ranking",
            students: "24,000 Students",
            image: "/study-abroad/college-university/oxford.png",
            country: "🇬🇧",
        },
        {
            name: "MIT - Massachusetts Institute",
            location: "Cambridge, MA | USA",
            ranking: "#3 World Ranking",
            students: "11,574 Students",
            image: "/study-abroad/college-university/mit.png",
            country: "🇺🇸",
        },
        {
            name: "University of Cambridge",
            location: "Cambridge | United Kingdom",
            ranking: "#4 World Ranking",
            students: "24,450 Students",
            image: "/study-abroad/college-university/cambridge.png",
            country: "🇬🇧",
        },
        {
            name: "Stanford University",
            location: "Stanford, CA | USA",
            ranking: "#5 World Ranking",
            students: "17,249 Students",
            image: "/study-abroad/college-university/stanford.png",
            country: "🇺🇸",
        },
        {
            name: "University of Toronto",
            location: "Toronto, ON | Canada",
            ranking: "#18 World Ranking",
            students: "97,000 Students",
            image: "/study-abroad/college-university/toronto.png",
            country: "🇨🇦",
        },
    ]

    return (
        <section className="py-10 md:py-16 bg-[#FFF]">
            <div className="container max-w-screen-xl mx-auto px-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
                    <div>
                        <h2 className="font-heading text-xl md:text-2xl lg:text-3xl text-[#252641]">
                            Top Foreign Universities
                        </h2>
                        <p className="text-sm md:text-base text-[#848d9b] mt-1">
                            Explore world-renowned universities across the globe
                        </p>
                    </div>

                    <button
                        role="button"
                        type="button"
                        className="heading-button border-[#f59e0b] hover:bg-[#f59e0b] text-[#f59e0b] hover:text-white  transition text-sm md:text-base px-4 md:px-6 py-2 w-fit"
                    >
                        All Universities
                    </button>
                </div>

                {/* Grid - Responsive: 1 col mobile, 2 cols tablet, 3 cols desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {universities.map((item, index) => (
                        <div
                            key={index}
                            className="group bg-white relative overflow-hidden rounded-xl border shadow-sm hover:shadow-lg transition cursor-pointer"
                        >
                            {/* Image Wrapper */}
                            <div className="relative overflow-hidden rounded-t-xl h-36 sm:h-40 md:h-48 w-full">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                                />

                                {/* Country Flag Badge */}
                                {/* <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs md:text-sm font-medium shadow-md">
                                    {item.country} {item.ranking}
                                </div> */}

                                {/* Download Button - Responsive sizing */}
                                <button
                                    role="button"
                                    className="absolute top-2 left-2 md:top-4 md:left-4 cursor-pointer flex items-center gap-2 md:gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs md:text-sm lg:text-base font-medium px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg shadow-md hover:from-teal-600 hover:to-cyan-600 transition"
                                >
                                    <Download className="w-4 h-4 md:w-5 md:h-5" />
                                    <span className="hidden xs:inline sm:inline">Download Brochure</span>
                                    <span className="xs:hidden sm:hidden">Brochure</span>
                                </button>

                                {/* Optional Overlay */}
                                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition" />
                            </div>

                            {/* Content */}
                            <div className="p-3 md:p-4">
                                <div className="flex items-center gap-1 text-xs md:text-sm text-gray-500 mb-1">
                                    <MapPin className="w-3 h-3" />
                                    <span className="truncate">{item.location}</span>
                                </div>

                                <h3 className="font-semibold text-[#252641] text-sm md:text-base lg:text-lg mb-2 md:mb-3 line-clamp-2">
                                    {item.name}
                                </h3>

                                <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm lg:text-base text-gray-500 mb-2 md:mb-3">
                                    <span>🎓 {item.students}</span>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-0.5 md:gap-1">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-3 h-3 md:w-4 md:h-4 fill-teal-500 text-teal-500"
                                            />
                                        ))}
                                    </div>

                                    <span className="text-xs md:text-sm font-medium text-teal-600 hover:text-cyan-600 transition-colors">
                                        View Details →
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
