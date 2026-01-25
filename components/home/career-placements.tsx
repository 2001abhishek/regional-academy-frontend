import Image from "next/image";
import {
  Target,
  GraduationCap,
  Briefcase,
  Rocket,
} from "lucide-react";

export function CareerPlacements() {
  const items = [
    {
      icon: <Target className="text-pink-500" />,
      title: "Expert Career Guidance",
      desc: "Personal mentoring from industry professionals",
    },
    {
      icon: <GraduationCap className="text-green-500" />,
      title: "Admission Support",
      desc: "End-to-end assistance from application to offer",
    },
    {
      icon: <Briefcase className="text-purple-500" />,
      title: "Internships & Jobs",
      desc: "Industry-linked opportunities tailored for you",
    },
    {
      icon: <Rocket className="text-rose-500" />,
      title: "High Placement Success Rate",
      desc: "Proven outcomes with top institutions",
    },
  ];

  return (
    <section className="relative py-24 bg-linear-to-b from-[#f6f9ff] via-white to-white overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2
                      w-150 h-150 bg-primary/10 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            {/* Top label – Poppins */}
            <p className="font-body text-primary text-sm font-medium mb-2">
              Your success story starts here
            </p>

            {/* Heading – Exo */}
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Career <span className="text-primary">Placements</span>
            </h2>

            {/* Subtitle – Poppins */}
            <p className="font-body text-gray-600 text-lg mb-10">
              Get placed in top universities and organizations worldwide
            </p>

            {/* Feature Cards */}
            <div className="space-y-6">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="relative group flex items-center gap-5
                             bg-white px-6 py-5 rounded-2xl
                             shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                             hover:shadow-[0_20px_50px_rgba(79,108,255,0.18)]
                             hover:-translate-y-1
                             transition-all duration-300"
                >
                  {/* Left hover accent */}
                  <span className="absolute left-0 top-1/2 -translate-y-1/2
                                   h-8 w-1 rounded-full bg-primary opacity-0
                                   group-hover:opacity-100 transition" />

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10
                                  flex items-center justify-center
                                  transition-transform duration-300
                                  group-hover:scale-110">
                    {item.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="font-body text-gray-600 text-base">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA – Exo */}
            <div className="mt-12">
              <button
                className="relative overflow-hidden font-heading text-lg font-semibold
                           bg-primary text-white px-10 py-4 rounded-xl
                           shadow-[0_15px_40px_rgba(79,108,255,0.35)]
                           hover:shadow-[0_20px_60px_rgba(79,108,255,0.45)]
                           transition-all active:scale-95"
              >
                <span className="relative z-10">
                  Explore Career Support →
                </span>
                <span className="absolute inset-0 bg-white/10 opacity-0
                                 hover:opacity-100 transition" />
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative h-105 md:h-120 lg:h-130 group">
            <Image
              src="/career-placements-img.png"
              alt="Career Placements"
              fill
              priority
              className="object-cover rounded-3xl
                         shadow-[0_30px_80px_rgba(0,0,0,0.18)]
                         transition-transform duration-700
                         group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 rounded-3xl
                            bg-linear-to-tr from-black/10 via-transparent to-transparent" />
          </div>

        </div>
      </div>
    </section>
  );
}

