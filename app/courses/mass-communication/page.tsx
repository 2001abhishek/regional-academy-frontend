import { Metadata } from "next"
import Image from "next/image"

import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
  Camera,
  Mic,
  Tv,
  Newspaper,
  Video,
  Users,
  Film
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Mass Communication | Regional Academy",
  description:
    "Explore Mass Communication courses, career opportunities, specializations, and top colleges in India and abroad.",
}
const specializations = [
  {
    title: "Journalism",
    description:
      "Reporting, news writing, investigative journalism, and media ethics.",
    icon: "/courses/mass-communication/journalism.svg",
    isImage: true,
  },
  {
    title: "Advertising & Public Relations",
    description:
      "Brand communication, public relations, corporate messaging, and campaigns.",
    icon: "/courses/mass-communication/advertising-pr.svg",
    isImage: true,
  },
  {
    title: "Digital Media & Content Creation",
    description:
      "Social media, digital storytelling, influencers, and online platforms.",
    icon: "/courses/mass-communication/digital-media.svg",
    isImage: true,
  },
  {
    title: "Broadcast Journalism",
    description:
      "TV news anchoring, reporting, production, and broadcasting techniques.",
    icon: "/courses/mass-communication/broadcast-journalism.svg",
    isImage: true,
  },
  {
    title: "Film & Television Production",
    description:
      "Direction, cinematography, editing, and production management.",
    icon: "/courses/mass-communication/film-tv.svg",
    isImage: true,
  },
  {
    title: "Radio & Audio Media",
    description:
      "Radio jockeying, podcasting, sound design, and audio storytelling.",
    icon: "/courses/mass-communication/radio-audio.svg",
    isImage: true,
  },
  {
    title: "Photography",
    description:
      "Photojournalism, commercial photography, and visual storytelling.",
    icon: "/courses/mass-communication/photography.svg",
    isImage: true,
  },
  {
    title: "Media Studies",
    description:
      "Media theory, communication research, and cultural analysis.",
    icon: "/courses/mass-communication/media-studies.svg",
    isImage: true,
  },
]
export default function MassCommunicationPage() {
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
              Media • Journalism • Storytelling
            </Badge>

            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
              Shaping <span className="text-primary">Media Voices</span> of Tomorrow
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Mass Communication empowers you to inform, influence, and inspire
              through journalism, media, film, and digital platforms.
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

      {/* About Mass Communication */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                What is Mass Communication?
              </h2>

              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Mass Communication is the study of how information, news, and
                  entertainment are created and delivered to large audiences.
                </p>
                <p>
                  It blends creativity, technology, storytelling, and ethics to
                  shape public opinion and media culture.
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Communication
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Creativity
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Influence
                </div>
              </div>
            </div>

            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-red-800 flex items-center justify-center p-8">
                <Tv className="text-white/20 w-64 h-64" />
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                <div className="relative z-10 text-white text-center">
                  <p className="text-5xl font-bold">3M+</p>
                  <p className="text-xl opacity-80">Media Professionals Worldwide</p>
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
              Media professionals are in demand across journalism, entertainment,
              advertising, and digital platforms.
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
                  News, Entertainment & Digital Media
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>TV channels, newspapers, digital media houses.</p>
                <p>Advertising agencies, PR firms, film industry.</p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/10 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <Globe className="w-10 h-10 text-blue-600 mb-4" />
                <CardTitle className="text-2xl font-bold">
                  Opportunities Worldwide
                </CardTitle>
                <CardDescription>
                  Global Media & Content Platforms
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>International media networks & studios.</p>
                <p>Digital platforms, OTT, global news agencies.</p>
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
          {/* Image */}
          <div className="w-full sm:w-2/5 bg-muted/30 flex items-center justify-center p-6">
            <div className="relative w-60 h-60">
              <Image
                src={spec.icon}
                alt={spec.title}
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Text */}
          <div className="px-6 py-8 sm:w-3/5">
            <h3 className="text-2xl font-bold mb-3">
              {spec.title}
            </h3>
            <p className="text-muted-foreground">
              {spec.description}
            </p>
          </div>
        </Card>
      ))}
    </div>
  </div>
</section>
      {/* Top Colleges */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />

        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              World-Class Education
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
              Learn Mass Communication at globally recognized institutions.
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
                  "Indian Institute of Mass Communication (IIMC)",
                  "Jamia Millia Islamia, New Delhi",
                  "Symbiosis Institute of Media & Communication, Pune",
                  "Xavier Institute of Communications, Mumbai",
                  "Asian College of Journalism, Chennai",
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
                  "University of Southern California (USC), USA",
                  "Columbia University, USA",
                  "University of Westminster, UK",
                  "University of Amsterdam, Netherlands",
                  "University of Melbourne, Australia",
                  "University of Leeds, UK",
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
                Ready to Build Your Media Career?
              </h2>
              <p className="text-lg md:text-xl text-white/80">
                Get expert guidance on Mass Communication colleges and career paths.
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
