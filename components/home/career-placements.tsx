import Image from "next/image";
import Link from "next/link"
import { Button } from "@/components/ui/button";
import { Target, GraduationCap, Briefcase, Rocket, ArrowRight } from "lucide-react";

export function CareerPlacements() {
  const features = [
    {
      icon: Target,
      title: "Expert Career Guidance",
      desc: "Personal mentoring from industry professionals",
    },
    {
      icon: GraduationCap,
      title: "Admission Support",
      desc: "End-to-end assistance from application to offer",
    },
    {
      icon: Briefcase,
      title: "Internships & Jobs",
      desc: "Industry-linked opportunities tailored for you",
    },
    {
      icon: Rocket,
      title: "High Placement Success Rate",
      desc: "Proven outcomes with top institutions",
    },
  ];

  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-150 h-150 bg-primary/10 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            {/* Top label */}
            <p className="text-primary text-sm font-medium mb-2">
              Your success story starts here
            </p>

            {/* Heading */}
           <Link href="/career-support">
  <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4 hover:text-primary transition-colors duration-300 cursor-pointer">
    Career <span className="text-primary">Placements</span>
  </h2>
</Link>

            {/* Subtitle */}
            <p className="text-muted-foreground text-lg mb-10">
              Get placed in top universities and organizations worldwide
            </p>

            {/* Feature cards */}
            <div className="space-y-6">
              {features.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="group relative flex items-center gap-5 bg-card text-foreground px-6 py-5 rounded-2xl border border-border shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Left accent bar */}
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition" />

                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>

                    {/* Text */}
                    <div>
                      <h4 className="font-heading text-lg font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-base">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-12">
  <Button
    asChild
    size="lg"
    className="font-semibold gap-2 shadow-lg hover:shadow-xl"
  >
    <Link href="/career-support">
      Explore Career Support
      <ArrowRight className="w-5 h-5" />
    </Link>
  </Button>
</div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative h-105 md:h-120 lg:h-130 group">
            <Image
              src="/career-placements-img.png"
              alt="Career Placements"
              fill
              priority
              className="object-cover rounded-3xl shadow-xl transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-background/10 via-transparent to-transparent" />
          </div>

        </div>
      </div>
    </section>
  );
}
