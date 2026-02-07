import { Metadata } from "next"
import Image from "next/image"
import {
  ArrowRight,
  Globe,
  MapPin,
  GraduationCap,
  Leaf,
  Tractor,
  Droplets,
  Wheat,
  Sprout,
  Bug
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { icon } from "leaflet"

export const metadata: Metadata = {
  title: "Agriculture | Regional Academy",
  description:
    "Explore Agriculture courses, career opportunities, specializations, and top colleges in India and abroad.",
}
const specializations = [
  {
    title: "Agronomy",
    description: "Crop production, soil management, and sustainable farming practices.",
    icon: "/courses/agriculture/agronomy.svg",
    type: "image",
  },
  {
    title: "Horticulture",
    description: "Fruit, vegetable, plantation, and ornamental crop cultivation.",
    icon: "/courses/agriculture/horticulture.svg",
    type: "image",
  },
  {
    title: "Agricultural Engineering",
    description: "Farm machinery, irrigation systems, and agricultural infrastructure.",
    icon: "/courses/agriculture/agricultural-engineering.svg",
    type: "image",
  },
  {
    title: "Soil Science",
    description: "Soil fertility, conservation, and nutrient management.",
    icon: "/courses/agriculture/soil-science.svg",
    type: "image",
  },
  {
    title: "Plant Pathology",
    description: "Crop disease management and plant health protection.",
    icon: Bug,
    type: "icon",
    isLucide: true,
  },
  {
    title: "Agricultural Economics",
    description: "Farm management, agri-business, and rural development.",
    icon: "/courses/agriculture/agricultural-economics.svg",
    type: "image",
  },
  {
    title: "Irrigation & Water Management",
    description: "Water resource management and modern irrigation techniques.",
    icon: "/courses/agriculture/irrigation-water-management.svg",
    type: "image",
  },
  {
    title: "Agri-Business Management",
    description: "Food supply chains, agri-entrepreneurship, and marketing.",
    icon: "/courses/agriculture/agri-business-management.svg",
    type: "image",
  },
]
export default function AgriculturePage() {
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
              Food • Farming • Sustainability
            </Badge>

            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground">
              Shaping the <span className="text-primary">Future of Agriculture</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Agriculture combines science, technology, and sustainability to
              ensure food security and rural development.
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

      {/* About Agriculture */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                What is Agriculture?
              </h2>

              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Agriculture is the science and practice of cultivating crops,
                  raising livestock, and managing natural resources for food
                  production.
                </p>
                <p>
                  Modern agriculture integrates biotechnology, engineering,
                  sustainability, and agribusiness to feed a growing population.
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Sustainability
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Innovation
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Food Security
                </div>
              </div>
            </div>

            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-muted shadow-2xl skew-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-900 flex items-center justify-center p-8">
                <Leaf className="text-white/20 w-64 h-64" />
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                <div className="relative z-10 text-white text-center">
                  <p className="text-5xl font-bold">1B+</p>
                  <p className="text-xl opacity-80">People Depend on Agriculture</p>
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
              Agriculture professionals play a vital role in food systems and
              rural economies worldwide.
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
                  Farming, Research & Agri-Business
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>Government departments, research institutes, NGOs.</p>
                <p>Agri-startups, fertilizer & seed companies.</p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/10 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <Globe className="w-10 h-10 text-blue-600 mb-4" />
                <CardTitle className="text-2xl font-bold">
                  Opportunities Worldwide
                </CardTitle>
                <CardDescription>
                  Global Food & Sustainability Sector
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>International research organizations & agribusiness firms.</p>
                <p>Food security, climate resilience & sustainability roles.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
          {/* SPECIALIZATIONS WITH IMAGES */}
<section className="py-20 md:py-32">
  <div className="container px-4 md:px-6 mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

      {specializations.map((spec, index) => (
        <Card
          key={index}
          className="group flex flex-col sm:flex-row overflow-hidden hover:shadow-lg transition-all"
        >

          {/* IMAGE / ICON */}
          <div className="w-full sm:w-2/5 bg-muted/30 flex items-center justify-center p-6">
            {spec.type === "image" ? (
              <div className="relative w-40 h-40">
                <Image
                  src={spec.icon as string}
                  alt={spec.title}
                  fill
                  className="object-contain"
                />
              </div>
            ) : (
              <spec.icon className="w-24 h-24 text-primary/80" />
            )}
          </div>

          {/* TEXT */}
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />

        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              World-Class Education
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
              Study Agriculture at leading institutions focused on innovation and sustainability.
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
                  "Indian Agricultural Research Institute (IARI), Delhi",
                  "Punjab Agricultural University, Ludhiana",
                  "Tamil Nadu Agricultural University, Coimbatore",
                  "Acharya N.G. Ranga Agricultural University",
                  "GB Pant University of Agriculture & Technology",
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
                  "Wageningen University & Research, Netherlands",
                  "University of California, Davis, USA",
                  "Cornell University, USA",
                  "University of Reading, UK",
                  "University of Queensland, Australia",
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
                Ready to Grow Your Career in Agriculture?
              </h2>
              <p className="text-lg md:text-xl text-white/80">
                Get expert guidance on Agriculture colleges and career paths.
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
