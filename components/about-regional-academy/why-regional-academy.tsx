import Image from "next/image"
import { GraduationCap, Landmark, RefreshCcw } from "lucide-react"

const items = [
  {
    title: "Expert Counselors",
    desc: "Get one-on-one guidance from experienced professionals who understand your goals and map out the perfect career path for you.",
    icon: GraduationCap,
    image: "/about/Experts-pana.svg",
    color: "bg-blue-50 dark:bg-blue-900/10",
    borderColor: "border-blue-100 dark:border-blue-800"
  },
  {
    title: "Top Colleges",
    desc: "Access admission support across India’s most trusted universities and institutions, ensuring you get the best education possible.",
    icon: Landmark,
    image: "/about/college students-bro.svg",
    color: "bg-purple-50 dark:bg-purple-900/10",
    borderColor: "border-purple-100 dark:border-purple-800"
  },
  {
    title: "End-to-End Support",
    desc: "From initial counselling to admission confirmation and beyond — we handle every step of the process so you can focus on learning.",
    icon: RefreshCcw,
    image: "/about/Coach-cuate.svg",
    color: "bg-teal-50 dark:bg-teal-900/10",
    borderColor: "border-teal-100 dark:border-teal-800"
  },
]

export function WhyRegionalAcademy() {
  return (
    <section className="bg-background py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-extrabold md:text-5xl mb-4">
            Why <span className="text-primary">Regional Academy</span>
          </h2>
          <p className="text-base text-muted-foreground md:text-xl">
            Everything you need for a successful academic journey, delivered with excellence and care.
          </p>
        </div>

        {/* Big Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <div
              key={index}
              className={`group relative flex flex-col items-center overflow-hidden rounded-[2rem] border ${item.borderColor} ${item.color} p-6 text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 lg:p-10`}
            >
              {/* Decorative Background Blob */}
              <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/40 blur-3xl transition-transform duration-500 group-hover:scale-110 dark:bg-white/5" />

              {/* Illustration */}
              <div className="relative mb-8 h-48 w-full transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/10">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="mb-4 font-heading text-2xl font-bold text-foreground">
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
