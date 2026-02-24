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
    <section className="py-28 bg-section-bg">
      {/* Header */}
      <div className="text-center mb-20 px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
          Our Core Values
        </h2>
        <p className="mt-5 font-poppins text-lg text-muted-foreground max-w-2xl mx-auto">
          The pillars that define our approach and success.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
        {values.map((item, index) => {
          const Icon = item.icon

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              whileHover={{ y: -15, scale: 1.02 }}
              className="
                group relative rounded-2xl
                p-10 text-center
                transition-all duration-500
                bg-gradient-to-br 
                from-[var(--very-light-blue)]
                via-[var(--light-lavender)]
                to-white
                shadow-[0_30px_90px_-35px_rgba(0,0,0,0.15)]
                hover:shadow-[0_40px_120px_-25px_rgba(91,114,238,0.35)]
              "
            >
              {/* Icon */}
              <div
                className="
                  mx-auto mb-8 flex h-16 w-16 items-center justify-center
                  rounded-full
                  bg-white/70
                  text-theme-primary
                  transition-all duration-500
                  group-hover:bg-theme-primary
                  group-hover:text-white
                "
              >
                <Icon size={32} strokeWidth={2} />
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                {item.title}
              </h3>

              {/* Divider */}
              <div className="mx-auto mb-6 h-[4px] w-12 rounded-full bg-theme-primary transition-all duration-500 group-hover:w-20" />

              {/* Description */}
              <p className="font-poppins text-base text-muted-foreground leading-relaxed">
                {item.description}
              </p>

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-theme-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}