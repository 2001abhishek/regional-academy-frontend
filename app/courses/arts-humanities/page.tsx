import { Metadata } from "next"
import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
  BookOpen,
  Users,
  Landmark,
  ScrollText,
  Palette,
  Languages,
  Library
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Arts & Humanities | Regional Academy",
  description:
    "Explore Arts & Humanities courses, career opportunities, specializations, and top colleges in India and abroad.",
}

const specializations = [
  {
    title: "BA in English Literature",
    description:
      "Study classical and modern literature, critical theory, writing, and cultural studies.",
    icon: BookOpen,
  },
  {
    title: "BA in History",
    description:
      "Explore ancient to modern civilizations, political movements, and historical research.",
    icon: ScrollText,
  },
  {
    title: "BA in Political Science",
    description:
      "Understand governance, public policy, international relations, and political ideologies.",
    icon: Landmark,
  },
  {
    title: "BA in Sociology",
    description:
      "Study social behavior, institutions, culture, and societal change.",
    icon: Users,
  },
  {
    title: "BA in Philosophy",
    description:
      "Explore ethics, logic, metaphysics, and critical reasoning traditions.",
    icon: Library,
  },
  {
    title: "BA in Psychology",
    description:
      "Understand human behavior, cognition, emotions, and mental processes.",
    icon: Users,
  },
  {
    title: "BA in Languages",
    description:
      "Study national and foreign languages with cultural immersion.",
    icon: Languages,
  },
  {
    title: "Fine Arts & Visual Arts",
    description:
      "Develop creativity in painting, sculpture, design, and visual expression.",
    icon: Palette,
  },
]

export default function ArtsHumanitiesPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-primary/5">
        <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
            <Badge
              variant="outline"
              className="px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary rounded-full"
            >
              Creativity & Critical Thinking
            </Badge>

            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
              Shaping <span className="text-primary">Thinkers & Creators</span> of Tomorrow
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Arts & Humanities focus on understanding human culture, expression,
              history, language, and ideas that shape society.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8">
                Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Get Counseling
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Arts & Humanities */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                What are Arts & Humanities?
              </h2>

              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Arts & Humanities explore human creativity, values, culture,
                  history, language, and social systems across time.
                </p>
                <p>
                  These disciplines develop critical thinking, communication,
                  creativity, ethical reasoning, and global awareness.
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Creativity
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Analysis
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Expression
                </div>
              </div>
            </div>

            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-900 flex items-center justify-center p-8">
                <GraduationCap className="text-white/20 w-64 h-64" />
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                <div className="relative z-10 text-white text-center">
                  <p className="text-5xl font-bold">4M+</p>
                  <p className="text-xl opacity-80">Arts Graduates Worldwide</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Scope & Opportunities */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Global Scope & Opportunities
            </h2>
            <p className="text-muted-foreground">
              Arts & Humanities graduates build impactful careers across diverse sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-primary/10 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <MapPin className="w-10 h-10 text-orange-600 mb-4" />
                <CardTitle className="text-2xl font-bold">
                  Opportunities in India
                </CardTitle>
                <CardDescription>
                  Education, Media & Public Services
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>Teaching, civil services, research, journalism.</p>
                <p>Content writing, media, NGOs, cultural institutions.</p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/10 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <Globe className="w-10 h-10 text-blue-600 mb-4" />
                <CardTitle className="text-2xl font-bold">
                  Opportunities Worldwide
                </CardTitle>
                <CardDescription>
                  Academia, Research & Global Organizations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>Universities, think tanks, museums, research bodies.</p>
                <p>International NGOs, diplomacy, publishing.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {specializations.map((spec, index) => (
              <Card
                key={index}
                className="group flex flex-col sm:flex-row overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="w-full sm:w-2/5 bg-muted/30 flex items-center justify-center p-6">
                  <spec.icon className="w-24 h-24 text-primary/80" />
                </div>
                <div className="px-6 py-8 sm:w-3/5">
                  <h3 className="text-2xl font-bold mb-3">{spec.title}</h3>
                  <p className="text-muted-foreground">{spec.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Colleges */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />

        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              World-Class Education
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
              Study Arts & Humanities at globally renowned institutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">

            {/* India */}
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
                  <li key={idx} className="flex items-center gap-3 text-lg font-medium">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
                    {college}
                  </li>
                ))}
              </ul>
            </div>

            {/* World */}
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
                  <li key={idx} className="flex items-center gap-3 text-lg font-medium">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
                    {college}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="bg-[var(--dark-blue)] rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-16 opacity-10">
              <GraduationCap className="w-64 h-64" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold font-heading">
                Ready to Shape Your Creative Future?
              </h2>
              <p className="text-lg md:text-xl text-white/80">
                Get expert guidance on Arts & Humanities colleges and career paths.
              </p>
              <Button
                size="lg"
                className="bg-white text-[var(--dark-blue)] hover:bg-gray-100 font-bold px-8 py-6 text-lg rounded-full"
              >
                Book Free Counseling
              </Button>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}
