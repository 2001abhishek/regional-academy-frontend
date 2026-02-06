"use client"

import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts"
import { Users, Building2, Award, TrendingUp } from "lucide-react"
import { AnimatedCounter } from "@/components/ui/animated-counter"

const chartData = [
  { year: "2015", bars: 20, growth: 25 },
  { year: "2018", bars: 35, growth: 40 },
  { year: "2021", bars: 55, growth: 30 },
  { year: "2025", bars: 75, growth: 50 },
]

const stats = [
  {
    icon: Users,
    value: 10000,
    suffix: "+",
    label: "Successful Admissions",
    bg: "from-blue-50 to-indigo-100",
  },
  {
    icon: Building2,
    value: 250,
    suffix: "+",
    label: "Partner Colleges",
    bg: "from-sky-50 to-blue-100",
  },
  {
    icon: Award,
    value: 10,
    suffix: "+",
    label: "Years of Excellence",
    bg: "from-pink-50 to-rose-100",
  },
  {
    icon: TrendingUp,
    value: 98,
    suffix: "%",
    label: "Student Satisfaction",
    bg: "from-amber-50 to-orange-100",
  },
]

export default function PremiumGrowthSection() {
  return (
    <section className="py-20 bg-[#0b1220]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-exo font-bold text-white">
            Our Growth Story
          </h2>
          <p className="mt-2 text-slate-400 font-poppins max-w-xl">
            From our inception in 2015 to becoming a trusted academic guide by 2025
          </p>
        </div>

        {/* Chart Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0e1627] to-[#020617] p-6 md:p-10 shadow-[0_0_60px_rgba(34,211,238,0.15)]">

          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,#1e3a8a30,transparent_60%)]" />

          <div className="relative h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>

                <Bar
                  dataKey="bars"
                  barSize={42}
                  radius={[8, 8, 0, 0]}
                  fill="url(#barGradient)"
                  animationDuration={1200}
                />

                <Line
                  type="monotone"
                  dataKey="growth"
                  stroke="#22d3ee"
                  strokeWidth={3}
                  dot={{
                    r: 6,
                    fill: "#22d3ee",
                    stroke: "#67e8f9",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 9 }}
                  animationDuration={1600}
                />

                <XAxis
                  dataKey="year"
                  tick={{ fill: "#94a3b8", fontFamily: "Poppins" }}
                  axisLine={false}
                />

                <YAxis
                  tick={{ fill: "#94a3b8", fontFamily: "Poppins" }}
                  axisLine={false}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#020617",
                    border: "1px solid #22d3ee",
                    borderRadius: "12px",
                    color: "#e5e7eb",
                    fontFamily: "Poppins",
                  }}
                />

                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#1e40af" stopOpacity={0.4} />
                  </linearGradient>
                </defs>

              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-8 mt-6 text-sm font-poppins text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-blue-500" />
              Growth Volume
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              Growth Trend
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className={`
                  rounded-2xl
                  bg-gradient-to-br ${stat.bg}
                  p-6
                  shadow-md
                  hover:shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                `}
              >
                <Icon className="w-8 h-8 text-blue-600 mb-4" />

                <div className="text-3xl font-exo font-bold text-[#1f2a44]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>

                <p className="mt-1 text-sm text-gray-600 font-poppins">
                  {stat.label}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
