"use client"

import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const categoriesWithCourses = [
    { name: "Engineering", image: "/engineering-img.png", count: "1200+" },
    { name: "Management", image: "/management-img.png", count: "1500+" },
    { name: "Medical", image: "/medical-img.png", count: "600+" },
    { name: "Law", image: "/law-img.png", count: "400+" },
    { name: "Computer Applications", image: "/engineering-img.png", count: "800+" },
    { name: "Pharmacy", image: "/medical-img.png", count: "350+" },
    { name: "Agriculture", image: "/agriculture-img.png", count: "200+" },
    { name: "Mass Communication", image: "/mass-communication-img.png", count: "150+" },
    { name: "Hospitality & Travel", image: "/hospitality-img.png", count: "250+" },
    { name: "Humanities & Social Sciences", image: "/humanities-img.png", count: "500+" },
    { name: "Commerce & Banking", image: "/management-img.png", count: "900+" },
    { name: "Architecture", image: "/engineering-img.png", count: "100+" },
    { name: "Design", image: "/humanities-img.png", count: "180+" },
    { name: "Education & Teaching", image: "/humanities-img.png", count: "450+" },
    { name: "Paramedical", image: "/medical-img.png", count: "300+" },
    { name: "Vocational Courses", image: "/hospitality-img.png", count: "120+" },
]

export default function CategoriesPage() {
    return (
        <main className="min-h-screen bg-background">
            {/* Header Section */}
            <section className="bg-muted/30 py-12 border-b">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                        Explore All <span className="text-primary">Categories</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Discover a wide range of academic fields and find the perfect path for your future career.
                    </p>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {categoriesWithCourses.map((category, index) => (
                            <div key={index} className="group cursor-pointer block">
                                <Link href={`/courses?category=${encodeURIComponent(category.name)}`}>
                                    <div className="relative overflow-hidden rounded-2xl mb-4 shadow-sm border border-border group-hover:shadow-md transition-all duration-300">
                                        <div className="aspect-[4/3] relative">
                                            <img
                                                src={category.image}
                                                alt={category.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                                {category.name}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mt-1 font-medium">
                                                {category.count} Colleges
                                            </p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shrink-0">
                                            <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-white transition-colors" />
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}