import { ArrowUpRight } from "lucide-react"

import Link from "next/link"

export function CategoriesSection() {
 const categories = [
  { name: "Management", slug: "management", colleges: 42, image: "/management-img.png" },
  { name: "Engineering", slug: "engineering", colleges: 42, image: "/engineering-img.png" },
  { name: "Law", slug: "law", colleges: 42, image: "/law-img.png" },
  { name: "Medical", slug: "medical", colleges: 42, image: "/medical-img.png" },
  { name: "Agriculture", slug: "agriculture", colleges: 42, image: "/agriculture-img.png" },
  { name: "Mass Communication", slug: "mass-communication", colleges: 42, image: "/mass-communication-img.png" },
  { name: "Hospitality", slug: "hospitality", colleges: 42, image: "/hospitality-img.png" },
  { name: "Humanities & Social Sciences", slug: "humanities", colleges: 42, image: "/humanities-img.png" },
]

  return (
    <section className="py-16 bg-background">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-foreground">Top Courses</h2>
            <p className="text-muted-foreground mt-1">Explore our Popular Courses </p>
          </div>
          <button role="button" type="button" className="heading-button border-foreground hover:border-primary text-foreground hover:text-white transition-colors">
            <Link href="/courses">All Courses</Link>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
       {categories.map((category, index) => (
  <Link
    key={index}
    href={`/courses/${category.slug}`}
    className="group cursor-pointer block"
  >
    <div className="relative overflow-hidden rounded-lg mb-3">
      <img
        src={category.image || "/placeholder.svg"}
        alt={category.name}
        className="w-full h-24 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-medium text-foreground">
          {category.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {category.colleges} Colleges
        </p>
      </div>

      <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary transition-colors">
        <ArrowUpRight className="h-4 w-4 text-primary group-hover:text-white transition-colors" />
      </div>
    </div>
  </Link>
))}
        </div>
      </div>
    </section>
  )
}
