import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export default function CoursesPage() {
  return (
    <div className="bg-[var(--section-bg)]">

      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Explore Career-Focused Courses in India
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
            Discover top Engineering, Medical, Management, Law and other professional
            programs with expert admission guidance from Regional Academy.
          </p>
          <Link
            href="/get-free-counselling"
            className="inline-flex items-center gap-2 bg-primary hover:opacity-90 px-6 py-3 rounded-full text-white font-medium transition"
          >
            Get Free Counselling
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ================= BROWSE BY CATEGORY ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-heading">
            Browse By Category
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              { name: "Engineering", slug: "engineering", img: "engineering-img.png" },
              { name: "Management", slug: "management", img: "management-img.png" },
              { name: "Medical", slug: "medical", img: "medical-img.png" },
              { name: "Commerce & Banking", slug: "commerce-banking", img: "commerce-img.png" },
              { name: "Sciences", slug: "science", img: "science-img.png" },
              { name: "Arts & Humanities", slug: "arts-humanities", img: "arts-img.png" },
              { name: "Mass Communication", slug: "mass-communication", img: "mass-communication-img.png" },
              { name: "Agriculture", slug: "agriculture", img: "agriculture-img.png" },
              { name: "Design", slug: "design", img: "design-img.png" },
              { name: "Pharmacy", slug: "pharmacy", img: "pharmacy-img.png" },
              { name: "Law", slug: "law", img: "law-img.png" },
              { name: "Education", slug: "education", img: "education-img.png" },
            ].map((category) => (
              <Link
                key={category.slug}
                href={`/courses/${category.slug}`}
                className="group bg-gray-50 rounded-xl overflow-hidden shadow hover:shadow-lg transition"
              >
                <div className="relative h-40">
                  <Image
                    src={category.img}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 text-center">
                  <h3 className="font-semibold text-lg">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Explore programs & top colleges
                  </p>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      
    {/* ================= POPULAR COURSES (COMPACT) ================= */}
<section className="py-16 bg-gradient-to-b from-white to-blue-50">
  <div className="max-w-7xl mx-auto px-4">

    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold font-heading mb-3">
        Popular Courses in India
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
        Explore high-demand career programs with strong placement and growth opportunities.
      </p>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

      {[
        { name: "B.Tech", img: "/popular-courses/btech.png", exam: "JEE", duration: "4Years" },
        { name: "MBBS", img: "/popular-courses/mbbs.png", exam: "NEET", duration: "5.5Years" },
        { name: "MBA", img: "/popular-courses/mba.png", exam: "CAT", duration: "2Years" },
        { name: "BBA", img: "/popular-courses/bba.png", exam: "CUET", duration: "3Years" },
        { name: "BCA", img: "/popular-courses/bca.png", exam: "Merit", duration: "3Years" },
        { name: "LLB", img: "/popular-courses/llb.png", exam: "CLAT", duration: "3–5Years" },
        { name: "B.Com", img: "/popular-courses/bcom.png", exam: "Merit", duration: "3Years" },
        { name: "B.Sc", img: "/popular-courses/bsc.png", exam: "CUET", duration: "3Years" },
        { name: "B.Pharm", img: "/popular-courses/bpharm.png", exam: "State CET", duration: "4Years" },
        { name: "M.Tech", img: "/popular-courses/mtech.png", exam: "GATE", duration: "2Years" },
        { name: "MCA", img: "/popular-courses/mca.png", exam: "CUET-PG", duration: "2Years" },
        { name: "B.Des", img: "/popular-courses/bdes.png", exam: "NID/UCEED", duration: "4Years" },
      ].map((course, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
        >
          <div className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-500">

  <Image 
    src={course.img}
    alt={course.name}
    width={600}
    height={400}
    className="object-cover w-full h-72 group-hover:scale-105 transition duration-500"
  />

  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

  <div className="absolute bottom-6 left-6 text-white">
    <h3 className="text-2xl font-bold">{course.name}</h3>
    <p className="text-sm opacity-90 mt-1">
      {course.exam} | {course.duration}
    </p>
  </div>
</div>
        </div>
      ))}

    </div>
  </div>
</section>
      {/* ================= COURSES BY QUALIFICATION ================= */}
<section className="relative py-28 bg-[#f3f6fb] overflow-hidden">

  {/* Soft Background Glow */}
  <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -z-10" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl -z-10" />

  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-20">
      <h2 className="text-5xl font-bold font-heading text-[#0f172a] relative inline-block">
        Courses By Qualification
        <span className="block w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></span>
      </h2>
      <p className="text-gray-500 text-lg mt-6 max-w-2xl mx-auto">
        Find the right academic pathway based on your educational level.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-10">

      {[
        {
          title: "After 10th",
          badge: "Early Start",
          icon: "🎓",
          items: ["Polytechnic", "ITI Programs", "Diploma Engineering"],
          accent: "bg-blue-600"
        },
        {
          title: "After 12th",
          badge: "Most Popular",
          icon: "📘",
          items: ["Engineering", "Medical", "BBA / B.Com", "BCA"],
          accent: "bg-indigo-600"
        },
        {
          title: "After Graduation",
          badge: "Advanced Level",
          icon: "🎯",
          items: ["MBA", "M.Tech", "MCA", "LLM"],
          accent: "bg-pink-600"
        }
      ].map((card, index) => (
        <div
          key={index}
          className="relative bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl 
                     transition-all duration-500 hover:-translate-y-2 
                     border border-gray-100 group"
        >

          {/* Accent Bar */}
          <div className={`absolute top-0 left-0 h-2 w-full ${card.accent} rounded-t-3xl`} />

          {/* Icon */}
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center 
                          justify-center text-3xl mb-6 group-hover:scale-110 
                          transition duration-500">
            {card.icon}
          </div>

          {/* Title & Badge */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-[#0f172a]">
              {card.title}
            </h3>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              {card.badge}
            </span>
          </div>

          {/* Divider */}
          <div className="w-10 h-1 bg-primary mb-6 rounded-full" />

          {/* Items */}
          <ul className="space-y-4 text-gray-600 text-lg">
            {card.items.map((item, i) => (
              <li
                key={i}
                className="hover:text-primary cursor-pointer transition flex justify-between"
              >
                {item}
                <span className="opacity-0 group-hover:opacity-100 transition">
                  →
                </span>
              </li>
            ))}
          </ul>

          {/* Button */}
          <div className="mt-8">
            <button className="text-primary font-semibold hover:underline text-lg">
              Explore Options →
            </button>
          </div>

        </div>
      ))}

    </div>
  </div>
</section>
      {/* ================= COURSES BY ENTRANCE EXAM ================= */}
<section className="relative py-32 bg-gradient-to-b from-[#f8fafc] to-[#eef2ff]">

  <div className="max-w-7xl mx-auto px-6">

    {/* Section Header */}
    <div className="text-center mb-20">
      <h2 className="text-5xl font-bold font-heading text-[#0f172a] mb-6">
        Courses By Entrance Exam
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Explore programs based on major national-level entrance examinations.
      </p>
    </div>

    {/* Exam Cards */}
    <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">

      {[
        { name: "JEE", field: "Engineering" },
        { name: "NEET", field: "Medical" },
        { name: "CAT", field: "MBA" },
        { name: "CLAT", field: "Law" },
        { name: "GATE", field: "M.Tech" },
        { name: "CUET", field: "UG Programs" },
      ].map((exam, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-8 shadow-lg 
                     hover:shadow-2xl hover:-translate-y-3 
                     transition-all duration-500 text-center border border-gray-100 group"
        >
          <div className="w-14 h-14 mx-auto mb-5 bg-primary/10 
                          text-primary rounded-full flex 
                          items-center justify-center 
                          text-xl font-bold 
                          group-hover:scale-110 transition duration-300">
            {exam.name}
          </div>

          <p className="text-gray-600 text-sm">
            {exam.field}
          </p>
        </div>
      ))}

    </div>

  </div>
</section>
      {/* ================= CTA SECTION ================= */}
<section className="py-24 bg-[var(--section-bg)]">
  <div className="max-w-6xl mx-auto px-6">

    <div className="rounded-2xl shadow-[var(--shadow-card)] 
                    bg-[var(--light-lavender)] 
                    text-center py-16 px-8">

      <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mb-6">
        Confused About Choosing the Right Course?
      </h2>

      <p className="text-[var(--gray)] text-lg mb-10 max-w-2xl mx-auto">
        Talk to our expert counselors and get personalized admission guidance tailored to your career goals.
      </p>
       <Link href="/get-free-counselling">
  <button
    className="bg-[var(--purple-gradient)] text-white 
               px-10 py-4 rounded-full font-semibold 
               shadow-lg hover:opacity-90 transition"
  >
    Get Free Counselling
  </button>
</Link>
  
    </div>

  </div>
</section>
    </div>
  )
}