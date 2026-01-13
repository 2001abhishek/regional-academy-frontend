import { ArrowUpRight } from "lucide-react"

export function CategoriesSection() {
  const categories = [
    { name: "Management", colleges: 42, image: "/business-management-students-in-meeting-room.jpg" },
    { name: "Engineering", colleges: 42, image: "/engineering-college-campus-building.jpg" },
    { name: "Law", colleges: 42, image: "/law-college-building-with-columns.jpg" },
    { name: "Medical", colleges: 42, image: "/medical-students-in-white-coats-studying.jpg" },
    { name: "Agriculture", colleges: 42, image: "/agriculture-college-students-in-field.jpg" },
    { name: "Mass Communication", colleges: 42, image: "/mass-communication-students-with-camera-equipment.jpg" },
    { name: "Hospitality", colleges: 42, image: "/hospitality-management-students-in-hotel-lobby.jpg" },
    { name: "Humanities & Social Sciences", colleges: 42, image: "/humanities-college-library-students-reading.jpg" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-3xl font-bold text-[#252641]">Top Categories</h2>
            <p className="text-[#848d9b] mt-1">Explore our Popular Categories</p>
          </div>
          <button className="border border-[#252641] text-[#252641] px-6 py-2 rounded-full text-sm font-medium hover:bg-[#252641] hover:text-white transition-colors">
            All Categories
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-3">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-[#252641]">{category.name}</h3>
                  <p className="text-sm text-[#848d9b]">{category.colleges} Colleges</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#5b72ee] flex items-center justify-center group-hover:bg-[#5b72ee] transition-colors">
                  <ArrowUpRight className="h-4 w-4 text-[#5b72ee] group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
