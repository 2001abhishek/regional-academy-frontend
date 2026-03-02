import Image from "next/image"
import Link from "next/link";
import { Metadata } from "next"
import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
  TrendingUp,
  DollarSign,
  Cpu,
  Building2,
  FlaskConical,
  Cog,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Engineering | Regional Academy",
  description:
    "Explore Engineering courses, top specializations, entrance exams, and career opportunities in India and abroad.",
}

const specializations = [
 {
  title: "Computer Science Engineering",
  image: "/courses/engineering/computer-science.png",
  salary: "₹8–25 LPA",
  exam: "JEE / State CET",
},
  {
  title: "Mechanical Engineering",
  image: "/courses/engineering/mechanical-engineering.png",
  salary: "₹6–15 LPA",
  exam: "JEE / State CET",
},
 {
  title: "Civil Engineering",
  image: "/courses/engineering/civil-engineering.png",
  salary: "₹5–12 LPA",
  exam: "JEE / State CET",
},
  {
  title: "Electrical Engineering",
  image: "/courses/engineering/electrical-engineering.png",
  salary: "₹6–18 LPA",
  exam: "JEE / State CET",
},
]

export default function EngineeringPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* HERO */}
    <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">

  <Image
    src="/courses/engineering/engineering-hero.png"
    alt="Engineering Students in Robotics Lab"
    fill
    priority
    className="object-cover object-center"
  />

  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

  <div className="relative z-10 text-center max-w-4xl px-6">
    
    <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-sm">
      Engineering 2026 Admissions
    </span>

    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
      Build the Future with{" "}
      <span className="text-blue-400">Engineering</span>
    </h1>

    <p className="text-lg md:text-xl text-white/80 mb-10">
      Discover top colleges, entrance exams, and high-paying careers in India and abroad.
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
      {/* WHY ENGINEERING */}
<section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-100">

  {/* Soft background glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

  <div className="relative container mx-auto px-4 text-center">

    {/* Heading  */}
    <h2 className="text-4xl font-bold mb-16 tracking-tight">
      Why Choose Engineering?
    </h2>

    <div className="grid md:grid-cols-3 gap-10">

      {/* Card 1 */}
      <div className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

        {/* Hover gradient overlay */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

        <div className="relative z-10">
          <TrendingUp className="mx-auto w-12 h-12 text-primary mb-6 transition-transform duration-300 group-hover:scale-110" />

          <h3 className="text-xl font-bold mb-4">
            High Growth Careers
          </h3>

          <p className="text-muted-foreground leading-relaxed">
            Engineers are among the highest-paid professionals globally.
          </p>
        </div>
      </div>

      {/* Card 2 */}
      <div className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

        <div className="relative z-10">
          <Globe className="mx-auto w-12 h-12 text-primary mb-6 transition-transform duration-300 group-hover:scale-110" />

          <h3 className="text-xl font-bold mb-4">
            Global Scope
          </h3>

          <p className="text-muted-foreground leading-relaxed">
            Work opportunities in USA, Germany, UK, Canada & more.
          </p>
        </div>
      </div>

      {/* Card 3 */}
      <div className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400/5 to-orange-400/10 opacity-0 group-hover:opacity-100 transition duration-500" />

        <div className="relative z-10">
          <Zap className="mx-auto w-12 h-12 text-primary mb-6 transition-transform duration-300 group-hover:scale-110" />

          <h3 className="text-xl font-bold mb-4">
            Future Technologies
          </h3>

          <p className="text-muted-foreground leading-relaxed">
            AI, Robotics, EV, Space Tech, Semiconductor & Green Energy.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>

    {/* SALARY SECTION */}
<section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-100">

  {/* Soft background glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

  <div className="relative container mx-auto px-4 text-center">

    {/* Heading */}
    <h2 className="text-4xl font-bold mb-16 tracking-tight">
      Engineering Salary Insights
    </h2>

    <div className="grid md:grid-cols-3 gap-10">

      {/* Card 1 */}
      <div className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

        <div className="relative z-10">
          <p className="text-4xl font-bold text-primary mb-3 transition-transform duration-300 group-hover:scale-105">
            ₹6–12 LPA
          </p>

          <p className="text-muted-foreground leading-relaxed">
            Average Engineer in India
          </p>
        </div>
      </div>

      {/* Card 2 */}
      <div className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

        <div className="relative z-10">
          <p className="text-4xl font-bold text-primary mb-3 transition-transform duration-300 group-hover:scale-105">
            ₹20+ LPA
          </p>

          <p className="text-muted-foreground leading-relaxed">
            Top IIT Graduates
          </p>
        </div>
      </div>

      {/* Card 3 */}
      <div className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

        <div className="relative z-10">
          <p className="text-4xl font-bold text-primary mb-3 transition-transform duration-300 group-hover:scale-105">
            $90,000+
          </p>

          <p className="text-muted-foreground leading-relaxed">
            Global Average Salary
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
      {/* SPECIALIZATIONS */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-16">
  <h2 className="text-4xl font-bold tracking-tight">
    Popular Engineering Branches
  </h2>

  <Link
    href="/engineering/all-branches"
    className="flex items-center gap-2 text-primary font-semibold hover:underline transition"
  >
    View All
    <ArrowRight className="w-4 h-4" />
  </Link>
</div>
          <div className="grid md:grid-cols-2 gap-10">
            {specializations.map((spec, i) => (
              <Card key={i} className="overflow-hidden group hover:shadow-xl transition">
                <div className="relative h-64 w-full overflow-hidden rounded-t-xl">
  <Image
    src={spec.image}
    alt={spec.title}
    fill
    className="object-cover transition-transform duration-500 hover:scale-105"
  />
</div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold">{spec.title}</h3>
                  <div className="flex gap-6 text-sm text-muted-foreground">
                    <span>📝 {spec.exam}</span>
                    <span>💰 {spec.salary}</span>
                    <span>⏳ 4 Years</span>
                  </div>
                  <Button variant="outline" className="mt-4">
                    Explore {spec.title.split(" ")[0]}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TOP ENGINEERING ENTRANCE EXAMS */}
<section className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-gray-100">

  {/* Soft background glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

  <div className="relative container mx-auto px-4 text-center">

    {/* SAME heading size as other sections */}
    <h2 className="text-4xl font-bold mb-16 tracking-tight">
      Top Engineering Entrance Exams
    </h2>

    <div className="grid md:grid-cols-4 gap-8">

      {[
        "JEE Main",
        "JEE Advanced",
        "BITSAT",
        "VITEEE"
      ].map((exam, index) => (
        <div
          key={index}
          className="group relative p-10 rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer"
        >

          {/* Gradient hover overlay */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

          <div className="relative z-10">
            <h3 className="text-lg font-bold tracking-wide transition-transform duration-300 group-hover:scale-105">
              {exam}
            </h3>

            {/* Animated underline */}
            <div className="mt-4 h-1 w-10 bg-primary mx-auto rounded-full transition-all duration-300 group-hover:w-20" />
          </div>
        </div>
      ))}

    </div>

  </div>
</section>

      {/* FINAL CTA */}
      {/* FINAL CTA SECTION */}
<section className="py-24 bg-gray-50">
  <div className="container mx-auto px-4">

    <div className="relative rounded-3xl bg-gradient-to-r from-indigo-200 via-purple-200 to-indigo-300 px-8 py-20 text-center shadow-lg">

      {/* Heading */}
      <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">
        Confused About Choosing the Right Course?
      </h2>

      {/* Subtext */}
      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed">
        Talk to our expert counselors and get personalized admission guidance
        tailored to your career goals.
      </p>

      {/* Button */}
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