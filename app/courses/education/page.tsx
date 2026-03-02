import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Metadata } from "next"
import { TrendingUp, Globe, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Education | Regional Academy",
  description:
    "Explore Education courses, teaching careers, entrance exams, and global opportunities in academic and training sectors.",
}

const programs = [
  {
    title: "B.Ed",
    image: "/courses/education/bed.png",
    salary: "₹3–8 LPA",
    exam: "State CET / CUET",
  },
  {
    title: "M.Ed",
    image: "/courses/education/med.png",
    salary: "₹5–12 LPA",
    exam: "University Entrance",
  },
  {
    title: "D.El.Ed",
    image: "/courses/education/deled.png",
    salary: "₹2–6 LPA",
    exam: "State Entrance",
  },
  {
    title: "Early Childhood Education",
    image: "/courses/education/early-education.png",
    salary: "₹3–7 LPA",
    exam: "Merit / Entrance",
  },
]

export default function EducationPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">

        <Image
          src="/courses/education/education-hero.png"
          alt="Education Students in Classroom"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 text-center max-w-4xl px-6">

          <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-sm">
            Education 2026 Admissions
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Shape the Future through{" "}
            <span className="text-blue-400">Education</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10">
            Explore teaching careers, academic leadership, and global education opportunities.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button className="rounded-full px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              Explore Specializations
            </Button>

            <Button asChild className="rounded-full px-8 bg-white text-primary hover:bg-gray-200">
              <Link href="/get-free-counselling">
                Get Free Counseling
              </Link>
            </Button>
          </div>

        </div>
      </section>

      {/* ================= WHY CHOOSE EDUCATION ================= */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-100">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16 tracking-tight">
            Why Choose Education?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              {
                icon: TrendingUp,
                title: "Stable Career Path",
                desc: "Teaching and academic roles offer long-term stability.",
              },
              {
                icon: Globe,
                title: "Global Teaching Scope",
                desc: "Opportunities in schools, universities & international institutions.",
              },
              {
                icon: Zap,
                title: "Impact Lives",
                desc: "Inspire and shape the next generation of leaders.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative z-10">
                  <item.icon className="mx-auto w-12 h-12 text-primary mb-6 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= SALARY ================= */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-100">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16 tracking-tight">
            Education Salary Insights
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              { value: "₹3–7 LPA", label: "School Teachers" },
              { value: "₹12+ LPA", label: "University Professors" },
              { value: "$90,000+", label: "International Educators" },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative z-10">
                  <p className="text-4xl font-bold text-primary mb-3 group-hover:scale-105 transition">
                    {item.value}
                  </p>
                  <p className="text-muted-foreground">{item.label}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= PROGRAMS ================= */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16">
  <h2 className="text-4xl font-bold tracking-tight">
    Popular Education Programs
  </h2>

  <Link
    href="/education/programs"
    className="flex items-center gap-2 text-primary font-semibold hover:underline transition"
  >
    View All
    <ArrowRight className="w-4 h-4" />
  </Link>
</div>

          <div className="grid md:grid-cols-2 gap-10">
            {programs.map((program, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition">

                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold">{program.title}</h3>

                  <div className="flex gap-6 text-sm text-muted-foreground">
                    <span>📝 {program.exam}</span>
                    <span>💰 {program.salary}</span>
                    <span>⏳ 2–4 Years</span>
                  </div>

                  <Button variant="outline" className="mt-4">
                    Explore {program.title.split(".")[0]}
                  </Button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ENTRANCE EXAMS ================= */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-gray-100">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16 tracking-tight">
            Top Education Entrance Exams
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {["CTET", "TET", "CUET", "University Entrance"].map((exam, i) => (
              <div
                key={i}
                className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative z-10">
                  <h3 className="text-lg font-bold tracking-wide group-hover:scale-105 transition">
                    {exam}
                  </h3>
                  <div className="mt-4 h-1 w-10 bg-primary mx-auto rounded-full group-hover:w-20 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl bg-gradient-to-r from-indigo-200 via-purple-200 to-indigo-300 px-8 py-20 text-center shadow-lg">

            <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">
              Confused About Choosing the Right Education Course?
            </h2>

            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed">
              Talk to our expert counselors and get personalized admission guidance tailored to your teaching career goals.
            </p>

            <Link href="/get-free-counselling">
              <button className="px-10 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Get Free Counselling
              </button>
            </Link>

          </div>
        </div>
      </section>

    </main>
  )
}