import { GraduationCap, Landmark, RefreshCcw } from "lucide-react"
const items = [
  {
    title: "Expert Counselors",
    desc: "Get one-on-one guidance from experienced professionals who understand your goals.",
    icon: GraduationCap,
  },
  {
    title: "Top Colleges",
    desc: "Admission support across India’s most trusted universities and institutions.",
    icon: Landmark,
  },
  {
    title: "End-to-End Support",
    desc: "From counselling to admission confirmation — we handle it all for you.",
    icon: RefreshCcw,
  },
]
export function WhyRegionalAcademy() {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="font-heading text-3xl font-extrabold md:text-4xl">
            Why <span className="text-primary">Regional Academy</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            Everything you need for a successful academic journey
          </p>
        </div>
        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {items.map(({ title, desc, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-3xl bg-card p-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:scale-110">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
