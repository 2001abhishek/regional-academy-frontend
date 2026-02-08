import Image from "next/image"
import { Metadata } from "next"
import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Arts & Humanities | Regional Academy",
  description:
    "Explore Arts & Humanities courses, career opportunities, specializations, and top colleges in India and abroad.",
}

/* =========================
   DATA
========================= */

type Specialization = {
  title: string
  description: string
  image: string
}

const specializations: Specialization[] = [
  {
    title: "BA in English Literature",
    description:
      "Study classical and modern literature, critical theory, writing, and cultural studies.",
    image: "/courses/arts-humanities/english.svg",
  },
  {
    title: "BA in History",
    description:
      "Explore ancient to modern civilizations, political movements, and historical research.",
    image: "/courses/arts-humanities/history.svg",
  },
  {
    title: "BA in Political Science",
    description:
      "Understand governance, public policy, international relations, and political ideologies.",
    image: "/courses/arts-humanities/political-science.svg",
  },
  {
    title: "BA in Sociology",
    description:
      "Study social behavior, institutions, culture, and societal change.",
    image: "/courses/arts-humanities/sociology.svg",
  },
  {
    title: "BA in Philosophy",
    description:
      "Explore ethics, logic, metaphysics, and critical reasoning traditions.",
    image: "/courses/arts-humanities/philosophy.svg",
  },
  {
    title: "BA in Psychology",
    description:
      "Understand human behavior, cognition, emotions, and mental processes.",
    image: "/courses/arts-humanities/psychology.svg",
  },
  {
    title: "BA in Languages",
    description:
      "Study national and foreign languages with cultural immersion.",
    image: "/courses/arts-humanities/languages.svg",
  },
  {
    title: "Fine Arts & Visual Arts",
    description:
      "Develop creativity in painting, sculpture, design, and visual expression.",
    image: "/courses/arts-humanities/fine-arts.svg",
  },
]
/* =========================
   PAGE
========================= */

export default function ArtsHumanitiesPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-primary/5">
        <div className="container px-4 md:px-6 mx-auto text-center max-w-3xl space-y-6">
          <Badge
            variant="outline"
            className="px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary rounded-full"
          >
            Creativity & Critical Thinking
          </Badge>

          <h1 className="text-4xl md:text-6xl font-heading font-bold">
            Shaping <span className="text-primary">Thinkers & Creators</span> of Tomorrow
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground">
            Arts & Humanities explore culture, expression, history, language,
            and ideas that shape human society.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-full px-8">
              Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">
              Get Counseling
            </Button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              What are Arts & Humanities?
            </h2>
            <p className="text-muted-foreground text-lg">
              These disciplines focus on understanding human culture, values,
              creativity, and social systems across time.
            </p>
            <p className="text-muted-foreground text-lg">
              They develop critical thinking, communication, ethical reasoning,
              and global awareness.
            </p>
          </div>

          <div className="relative h-[380px] rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-900 flex items-center justify-center">
              <GraduationCap className="w-64 h-64 text-white/20" />
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative text-white text-center">
                <p className="text-5xl font-bold">4M+</p>
                <p className="text-xl opacity-80">Graduates Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Global Scope & Opportunities
            </h2>
            <p className="text-muted-foreground">
              Arts graduates build impactful careers across education, media,
              research, and global organizations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <MapPin className="w-10 h-10 text-orange-600 mb-4" />
                <CardTitle className="text-2xl font-bold">Opportunities in India</CardTitle>
                <CardDescription>Education, Media & Public Services</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-2">
                <p>Teaching, journalism, civil services, NGOs.</p>
                <p>Research, publishing, cultural institutions.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="w-10 h-10 text-blue-600 mb-4" />
                <CardTitle className="text-2xl font-bold">Opportunities Worldwide</CardTitle>
                <CardDescription>Academia & Global Organizations</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-2">
                <p>Universities, think tanks, diplomacy.</p>
                <p>Museums, international NGOs, research bodies.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-6 mx-auto grid lg:grid-cols-2 gap-8">
          {specializations.map((spec, index) => (
            <Card
              key={index}
              className="flex flex-col sm:flex-row overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="w-full sm:w-2/5 bg-muted/30 flex items-center justify-center p-6">
                <div className="relative w-[180px] h-[180px]">
                  <Image
                    src={spec.image}
                    alt={spec.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="px-6 py-8 sm:w-3/5">
                <h3 className="text-2xl font-bold mb-3">{spec.title}</h3>
                <p className="text-muted-foreground">{spec.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
         {/* Top Colleges */}
<section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
  {/* Background image layer (same style as Engineering) */}
  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />

  <div className="container px-4 md:px-6 mx-auto relative z-10">
    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
        World-Class Education
      </h2>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
        Study Arts & Humanities at globally renowned institutions.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
      
      {/* INDIA CARD */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-white/20 rounded-lg">
            <span className="text-2xl">🇮🇳</span>
          </div>
          <h3 className="text-2xl font-bold">Top Colleges in India</h3>
        </div>

        <ul className="grid gap-3">
          {[
            "University of Delhi",
            "Jawaharlal Nehru University (JNU)",
            "Banaras Hindu University (BHU)",
            "University of Hyderabad",
            "St. Stephen’s College, Delhi",
            "Loyola College, Chennai",
            "Presidency University, Kolkata",
            "Christ University, Bangalore",
          ].map((college, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 text-lg font-medium"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
              {college}
            </li>
          ))}
        </ul>
      </div>

      {/* WORLD CARD */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-white/20 rounded-lg">
            <span className="text-2xl">🌍</span>
          </div>
          <h3 className="text-2xl font-bold">Top Colleges Worldwide</h3>
        </div>

        <ul className="grid gap-3">
          {[
            "University of Oxford, UK",
            "University of Cambridge, UK",
            "Harvard University, USA",
            "Stanford University, USA",
            "University of California, Berkeley, USA",
            "London School of Economics (LSE), UK",
            "University of Toronto, Canada",
            "Australian National University, Australia",
          ].map((college, idx) => (
            <li
              key={idx}
              className="flex items-center gap-3 text-lg font-medium"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
              {college}
            </li>
          ))}
        </ul>
      </div>

    </div>
  </div>
</section>
{/* CTA */} <section className="py-24"> 
  <div className="container px-4 md:px-6 mx-auto">
     <div className="bg-[var(--dark-blue)] rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden"> 
      <div className="absolute top-0 right-0 p-16 opacity-10"> 
        <GraduationCap className="w-64 h-64" />
         </div> <div className="relative z-10 max-w-3xl mx-auto space-y-8">
           <h2 className="text-3xl md:text-5xl font-bold font-heading"> 
            Ready to Shape Your Creative Future? 
            </h2>
             <p className="text-lg md:text-xl text-white/80"> 
             Get expert guidance on Arts & Humanities colleges and career paths. 
             </p>
              <Button size="lg" className="bg-white text-[var(--dark-blue)] hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full" >
                 Book Free Counseling 
                 </Button>
                  </div> 
                  </div>
                   </div>
                    </section> 
                    </main>
                     )
                     }
      
    