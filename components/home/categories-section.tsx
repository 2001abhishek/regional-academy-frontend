import { ArrowUpRight } from "lucide-react"

export function CategoriesSection() {
  const categories = [
    { name: "Management", colleges: 42, image: "/management-img.png" },
    { name: "Engineering", colleges: 42, image: "/engineering-img.png" },
    { name: "Law", colleges: 42, image: "/law-img.png" },
    { name: "Medical", colleges: 42, image: "/medical-img.png" },
    { name: "Agriculture", colleges: 42, image: "/agriculture-img.png" },
    { name: "Mass Communication", colleges: 42, image: "/mass-communication-img.png" },
    { name: "Hospitality", colleges: 42, image: "/hospitality-img.png" },
    { name: "Humanities & Social Sciences", colleges: 42, image: "/humanities-img.png" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-[28px] lg:text-[32px] font-bold text-[#252641]">Top Categories</h2>
            <p className="text-[#848d9b] mt-1">Explore our Popular Categories</p>
          </div>
          <button role="button" type="button" className="cursor-pointer border border-[#252641] hover:border-[#5B72EE] text-[#252641] px-6 py-2 rounded-full text-sm font-medium hover:bg-[#5B72EE] hover:text-white transition-colors">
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
