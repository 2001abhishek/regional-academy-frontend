"use client"

import { motion } from "framer-motion"
import { GraduationCap, ShieldCheck, UserCheck } from "lucide-react"

const values = [
  {
    title: "Student-First Approach",
    description:
      "Every decision we make is driven by what truly benefits the student's future and long-term confidence.",
    icon: GraduationCap,
  },
  {
    title: "Transparency & Integrity",
    description:
      "Clear guidance, honest counselling, and ethical practices that families can trust without hesitation.",
    icon: ShieldCheck,
  },
  {
    title: "Personalized Guidance",
    description:
      "No generic advice. Every student receives a strategy tailored to their strengths and aspirations.",
    icon: UserCheck,
  },
]

export function CoreValues() {
  return (
    <section className="py-20 bg-background">
      {/* Header */}
      <div className="text-center mb-14 px-4">
        <h2 className="font-heading font-exo font-bold text-3xl md:text-4xl text-foreground">
          Our Core Values
        </h2>
        <p className="mt-3 font-poppins text-muted-foreground max-w-xl mx-auto">
          The pillars that define our approach and success.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {values.map((item, index) => {
          const Icon = item.icon

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="
                relative rounded-3xl
                bg-gradient-to-br from-indigo-500 via-indigo-400 to-indigo-300
                p-[1px]
                shadow-xl
              "
            >
              {/* Inner Card */}
              <div
                className="
                  h-full rounded-3xl bg-background/90 backdrop-blur-xl
                  px-8 py-10 text-center
                  transition-all
                "
              >
                {/* Icon */}
                <div
                  className="
                    mx-auto mb-6 flex h-16 w-16 items-center justify-center
                    rounded-full
                    bg-indigo-500/15
                    text-indigo-600
                    shadow-md
                  "
                >
                  <Icon size={30} strokeWidth={2} />
                </div>

                {/* Title */}
                <h3 className="font-heading font-exo text-lg font-semibold text-foreground mb-3">
                  {item.title}
                </h3>

                {/* Divider */}
                <div className="mx-auto mb-4 h-[3px] w-10 rounded-full bg-indigo-500" />

                {/* Description */}
                <p className="font-poppins text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Glow */}
              <div
                className="
                  pointer-events-none absolute inset-0 rounded-3xl
                  bg-indigo-500/30 blur-2xl opacity-30
                "
              />
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
