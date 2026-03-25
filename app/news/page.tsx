import Link from "next/link"
import Image from "next/image"

export default function NewsPage() {
  const newsList = [
    {
      title: "JEE Main 2026 Session 2 Registration Open",
      link: "/news/jee-main-2026",
      date: "Feb 02, 2026",
      description:
        "NTA has opened JEE Main 2026 Session 2 registrations. Last date to apply is February 25.",
      image: "/news/jee-main.png",
    },
    {
      title: "NEET UG 2026 Exam Date Announced",
      link: "/news/neet-ug-2026",
      date: "Jan 24, 2026",
      description:
        "NEET UG 2026 scheduled for May 3. Official notification released by NTA.",
      image: "/news/neet-ug.png",
    },
    {
      title: "CUET UG 2026 Registration to Begin in March",
      link: "/news/cuet-ug-2026",
      date: "Mar 05, 2026",
      description:
        "CUET UG 2026 application window expected to open in mid-March.",
      image: "/news/cuet.png",
    },
    {
      title: "CAT 2025 Final Results Declared by IIM Calcutta",
      link: "/news/cat-2024-result",
      date: "Dec 19, 2025",
      description:
        "CAT 2025 results announced. Engineering candidates dominate top percentile list.",
      image: "/news/cat-exam.png",
    },
    {
      title: "GATE 2026 Application Form Released by IIT Bombay",
      link: "/news/gate-2026-registration",
      date: "Aug 20, 2026",
      description:
        "IIT Bombay opens GATE 2026 application portal. Exam scheduled for February 2026.",
      image: "/news/gate.png",
    },
    {
      title: "NIRF 2026 Rankings to Be Released in April",
      link: "/news/nirf-2026-ranking",
      date: "Feb 18, 2026",
      description:
        "Ministry of Education to release NIRF 2026 rankings for universities and colleges.",
      image: "/news/nirf.png",
    },
    {
      title: "CLAT 2026 Registration Window Opens",
      link: "/news/clat-2026-registration",
      date: "Aug 01, 2026",
      description:
        "Consortium of NLUs opens CLAT 2026 registration for law aspirants.",
      image: "/news/clat.png",
    },
    {
      title: "UPSC Civil Services 2026 Notification Released",
      link: "/news/upsc-2026-notification",
      date: "Feb 10, 2026",
      description:
        "UPSC releases Civil Services 2026 notification. Applications open till March.",
      image: "/news/upsc.png",
    },
    {
      title: "AICTE Approves 50 New Engineering Colleges in India",
      link: "/news/aicte-new-colleges",
      date: "Jan 30, 2026",
      description:
        "AICTE grants approval to expand engineering education across India.",
      image: "/news/aicte.png",
    },
      {
  title: "IIM Ahmedabad Launches MBA in AI & Analytics",
  category: "MBA News",
  date: "Jan 10, 2026",
  description:
    "New AI-focused MBA specialization introduced for future business leaders.",
  image: "/news/iim-ai-mba.png",
  link: "/news/iim-ai-mba",
},
    {
      title: "CBSE Board Exam 2026 Dates Announced",
      link: "/news/cbse-board-2026",
      date: "Jan 15, 2026",
      description:
        "CBSE releases Class 10 & 12 Board Exam 2026 timetable. Exams start in March.",
      image: "/news/cbse.png",
    },
    {
      title: "NMC Updates NEET 2026 Eligibility Criteria",
      link: "/news/neet-eligibility-2026",
      date: "Feb 05, 2026",
      description:
        "National Medical Commission updates eligibility norms for NEET UG 2026.",
      image: "/news/nmc.png",
    },
  ]

  return (
    <section className="py-16 container mx-auto px-4">
      <h1 className="text-3xl font-bold mb-10">
        All Latest Education & Entrance Updates 2026
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {newsList.map((item, index) => (
          <Link
            key={index}
            href={item.link}
            className="group border rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative h-52 w-full">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition"
              />
            </div>

            <div className="p-4">
              <p className="text-sm text-muted-foreground">{item.date}</p>
              <h3 className="font-semibold text-lg mt-2 group-hover:text-primary">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}