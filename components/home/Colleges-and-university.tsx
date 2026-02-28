import { Download, Briefcase } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const colleges = [
  {
    name: "KIIT University",
    location: "Bhubaneswar, Odisha | UGC",
    duration: "4 Years",
    students: "30,000+ Students",
    salary: "Avg. 6-8 LPA",
    image: "/popular-colleges/KIIT-UNIVERSITY.png",
  },
  {
    name: "SOA University (Siksha 'O' Anusandhan)",
    location: "Bhubaneswar, Odisha | UGC",
    duration: "4 Years",
    students: "20,000+ Students",
    salary: "Avg. 4-6 LPA",
    image: "/popular-colleges/SOA-UNIVERSITY.png",
  },
  {
    name: "Birla Global University",
    location: "Bhubaneswar, Odisha | UGC",
    duration: "4 Years",
    students: "5,000+ Students",
    salary: "Avg. 5-7 LPA",
    image: "/popular-colleges/BIRLA-GLOBAL-UNIVERSITY.png",
  },
  {
    name: "C V Raman Global University",
    location: "Bhubaneswar, Odisha | UGC",
    duration: "4 Years",
    students: "10,000+ Students",
    salary: "Avg. 4.5-6.5 LPA",
    image: "/popular-colleges/C-V-RAMANA-GLOBAL-UNIVERSITY.png",
  },
  {
    name: "Silicon University",
    location: "Bhubaneswar, Odisha | UGC",
    duration: "4 Years",
    students: "8,000+ Students",
    salary: "Avg. 5-8 LPA",
    image: "/popular-colleges/SILICON-UNIVERSITY.png",
  },
  {
    name: "DRIEMS University",
    location: "Cuttack, Odisha | UGC",
    duration: "4 Years",
    students: "5,000+ Students",
    salary: "Avg. 3.5-5 LPA",
    image: "/popular-colleges/DRIMS-UNIVERSITY.png",
  },
]

export function CollegesSection() {
  return (
    <section className="py-10 md:py-16 bg-[var(--section-bg)]">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
          <div>
            <Link href="/popular-colleges">
  <h2 className="font-heading text-xl md:text-2xl lg:text-3xl text-foreground cursor-pointer hover:text-primary transition-colors">
    Colleges & University's
  </h2>
</Link>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Explore our Popular Colleges
            </p>
          </div>
          <button role="button" type="button" className="heading-button border-foreground hover:border-primary text-foreground hover:text-white transition-colors">
            <Link href="/popular-colleges">View All</Link>
          </button>
        </div>

        {/* Grid - Responsive: 1 col mobile, 2 cols tablet, 4 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {colleges.map((item, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden rounded-xl border-border shadow-sm hover:shadow-md transition-all cursor-pointer h-full border p-0 gap-0"
            >
              <div className="relative w-full h-36 sm:h-40 md:h-48 bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />

                {/* Download Button - Using Subscribe gradient */}
                <Button
                  size="sm"
                  className="absolute top-2 left-2 md:top-4 md:left-4 gap-2 h-auto py-1.5 px-3 bg-gradient-to-br from-gray-900 via-indigo-950 to-primary border-none shadow-md hover:opacity-90 transition-opacity"
                >
                  <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span className="hidden xs:inline sm:inline text-xs md:text-sm">Download Brochure</span>
                  <span className="xs:hidden sm:hidden text-xs">Brochure</span>
                </Button>

                {/* Optional Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <CardContent className="p-3 md:p-4">
                <p className="text-xs md:text-sm text-muted-foreground mb-1 truncate">
                  {item.location}
                </p>

                <h3 className="font-semibold text-foreground text-sm md:text-base lg:text-lg mb-2 md:mb-3 line-clamp-2">
                  {item.name}
                </h3>

                <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-muted-foreground mb-3">
                  <span>⏱ {item.duration}</span>
                  <span>🎓 {item.students}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-auto">
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-full py-0.5 px-2.5 border-none"
                  >
                    <Briefcase className="w-3 h-3" />
                    {item.salary}
                  </Badge>

                  <span className="text-xs md:text-sm font-medium text-primary hover:underline underline-offset-4 transition-all">
                    View More
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}