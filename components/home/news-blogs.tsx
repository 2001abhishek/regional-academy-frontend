import { Calendar, Grid, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

import Link from "next/link"

export function NewsBlogs() {
  const blogs = [
    {
      title: "JEE Main 2026 Session 2: Registration Open from Feb 01 to Feb 25",
      category: "Exam Alerts",
      date: "Feb 02, 2026",
      description:
        "NTA has opened online applications for JEE Main 2026 Session 2. Candidates can apply until February 25, 2026. Exams from April 02.",
      image: "/news/jee-main.png",
      link: "/news/jee-main-2026",
    },
    {
      title: "NEET UG 2026 Tentatively Scheduled for May 3; Official Notification Soon",
      category: "Medical Entrance",
      date: "Jan 24, 2026",
      description:
        "Aspirants gear up as NEET UG 2026 is expected to be held on May 3rd. Detailed notification and application forms likely in February.",
      image: "/news/neet-ug.png",
      link: "/news/neet-ug-2026",
    },
    {
      title: "CAT 2024 Results Announced: Engineers Dominate Top Percentiles",
      category: "MBA News",
      date: "Dec 19, 2024",
      description:
        "IIM Calcutta has declared CAT 2024 results. 13 out of 14 candidates scoring 100 percentile are from engineering backgrounds.",
      image: "/news/cat-exam.png",
      link: "/news/cat-2024-result",
    },

  // ✅ NEW ITEMS ADDED BELOW

  {
    title: "CUET UG 2026 Registration to Begin in March",
    category: "University Entrance",
    date: "Mar 05, 2026",
    description:
      "CUET UG 2026 application window expected to open in mid-March.",
    image: "/news/cuet.png",
    link: "/news/cuet-ug-2026",
  },
  {
    title: "GATE 2026 Application Form Released by IIT Bombay",
    category: "Engineering Entrance",
    date: "Aug 20, 2026",
    description:
      "IIT Bombay opens GATE 2026 application portal. Exam scheduled for February 2026.",
    image: "/news/gate.png",
    link: "/news/gate-2026-registration",
  },
  {
    title: "CLAT 2026 Registration Window Opens",
    category: "Law Entrance",
    date: "Aug 01, 2026",
    description:
      "Consortium of NLUs opens CLAT 2026 registration for law aspirants.",
    image: "/news/clat.png",
    link: "/news/clat-2026-registration",
  },
]

  return (
    <section className="py-16 md:py-24 bg-muted/40">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
           <Link href="/news">
  <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-3 cursor-pointer hover:text-primary transition-colors">
    Top News & Updates
  </h2>
</Link>
            <p className="text-muted-foreground text-lg">
              Stay informed with the latest exam alerts and educational news
            </p>
          </div>

          <Link href="/news">
  <Button
    variant="outline"
    className="hidden md:flex gap-2 group"
  >
    View All News
    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
  </Button>
</Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((item, index) => (
            <Link key={index} href={item.link} className="block h-full">
              <Card
                className="group overflow-hidden border-border/50 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <CardContent className="p-6 flex flex-col flex-1">
                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs font-medium mb-4">
                    <Badge variant="secondary" className="gap-1.5">
                      <Grid className="w-3.5 h-3.5" />
                      {item.category}
                    </Badge>

                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                    {item.description}
                  </p>

                  {/* Read More Link */}
                  <div className="mt-auto pt-4 border-t border-border flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Read Full Story
                    <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Button variant="outline" className="w-full gap-2 group">
            View All News
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
