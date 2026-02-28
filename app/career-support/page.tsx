import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  Rocket,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Users,
} from "lucide-react"

export default function CareerSupportPage() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-800 text-white py-28">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />

        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Career Placements & Support
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            We help students secure top university admissions and high-paying careers
            worldwide with expert mentorship and industry partnerships.
          </p>

          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            Book Free Career Consultation
          </button>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-8">
              Why Choose Our Career Support?
            </h2>

            <div className="space-y-6">
              {[
                "Personal 1-on-1 career mentoring",
                "University & company tie-ups",
                "Internship opportunities",
                "Resume & interview training",
                "100% placement assistance"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-indigo-600 mt-1" />
                  <p className="text-lg text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-3xl rounded-3xl" />
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/career-support/career-hero.png"
                alt="Career Guidance"
                width={700}
                height={550}
                className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ================= PREMIUM STATS SECTION ================= */}
      <section className="relative py-24 bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-800 text-white overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]" />

        <div className="relative container mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-16">
            Our Impact in Numbers
          </h2>

          <div className="grid md:grid-cols-4 gap-10">
            {[
              { icon: Users, number: "5000+", label: "Students Placed" },
              { icon: GraduationCap, number: "200+", label: "University Partners" },
              { icon: Briefcase, number: "150+", label: "Recruiting Companies" },
              { icon: TrendingUp, number: "95%", label: "Placement Success Rate" }
            ].map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:scale-105 transition-all duration-300"
              >
                <stat.icon className="w-10 h-10 mx-auto mb-6 text-teal-400" />
                <h3 className="text-4xl font-extrabold mb-2">
                  {stat.number}
                </h3>
                <p className="text-white/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-28 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="container mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-20">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-12">

            {[
              {
                icon: Users,
                title: "Career Assessment",
                desc: "We evaluate your interests, skills, and goals to create a personalized roadmap."
              },
              {
                icon: GraduationCap,
                title: "Skill Development",
                desc: "Enhance industry-relevant skills with expert mentoring and structured training."
              },
              {
                icon: Briefcase,
                title: "Internship Matching",
                desc: "Get matched with top companies for real-world experience."
              },
              {
                icon: Rocket,
                title: "Final Placement",
                desc: "Crack interviews confidently and secure top placements."
              }
            ].map((step, i) => (
              <div
                key={i}
                className="relative group p-10 bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/5 to-teal-400/10 opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative z-10">
                  <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white mb-6 shadow-lg">
                    <step.icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-bold mb-4">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 flex justify-center">

          <div className="relative max-w-4xl w-full rounded-3xl p-16 text-center overflow-hidden shadow-2xl bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-800 text-white">

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                Ready to Build Your Future?
              </h2>

              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
                Get personalized career guidance and placement support from our experts today.
              </p>

              <button className="px-8 py-4 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Get Free Career Guidance
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}