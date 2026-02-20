import Link from "next/link"
import Image from "next/image"
import { MapPin, Shield, FileText, Scale } from "lucide-react"

const regionalCenters = [
  { location: "Mumbai, Maharashtra", region: "Regional Center - West" },
  { location: "Visakhapatnam, Andhra Pradesh", region: "Regional Center - South East" },
  { location: "Delhi", region: "Regional Center - North" },
  { location: "Patna, Bihar", region: "Regional Center - East" },
  { location: "Ranchi, Jharkhand", region: "Regional Center - Jharkhand" },
  { location: "Jaipur, Rajasthan", region: "Regional Center - Rajasthan" },
  { location: "Kolkata, West Bengal", region: "Regional Center - East" },
  { location: "Chennai, Tamil Nadu", region: "Regional Center - South" },
]

const abroadCenters = [
  { location: "Dubai", country: "United Arab Emirates" },
  { location: "Moscow", country: "Russia" },
  { location: "Chicago", country: "USA" },
  { location: "Amsterdam", country: "Netherlands" },
  { location: "London", country: "United Kingdom" },
  { location: "Berlin", country: "Germany" },
  { location: "Paris", country: "France" },
  { location: "Rome", country: "Italy" },
  { location: "Toronto", country: "Canada" },
  { location: "Auckland", country: "New Zealand" },
  { location: "Sydney", country: "Australia" },
  { location: "Singapore", country: "Singapore" },
]

export function Footer() {
  return (
    <footer
      className="text-white flex flex-col"
      style={{
        background: "linear-gradient(180deg, var(--dark-blue) 0%, #000431 100%)",
      }}
    >
      {/* MAIN FOOTER CONTENT */}
      <div className="w-full px-6 md:px-12 lg:px-24 py-8 md:py-12 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-6">

          {/* ABOUT */}
          <div className="space-y-5">
            <div className="mb-6 -mt-20 relative z-10 w-fit">
              <Image
                src="/trademarks/regional_academy_illustrator.svg"
                alt="Regional Academy Trademark"
                width={400}
                height={120}
                className="h-auto w-[280px] md:w-[320px] object-contain brightness-0 invert drop-shadow-lg"
              />
            </div>

            <div className="flex gap-3 text-white/70 text-sm leading-6 pl-1">
              <MapPin className="w-4 h-4 shrink-0 text-primary mt-1" />
              <p className="max-w-[260px]">
                613/5636, Shining Villa, 1st Floor Jagamara, Bhubaneswar, Odisha 751030, India
              </p>
            </div>

            <div className="space-y-2 text-sm text-white/60 pl-1">
              <p className="flex items-center gap-3">
                <span className="text-base bg-white/5 p-1 rounded-full">📞</span>
                <span>06743586108</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="text-base bg-white/5 p-1 rounded-full">✉️</span>
                <span>regionalacademyedu@gmail.com</span>
              </p>
            </div>
          </div>

          {/* REGIONAL CENTERS */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-5 border-b border-white/10 pb-2 w-fit">
              Regional Centers
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm text-white/70">
              {regionalCenters.map((center, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="font-medium text-white text-sm">
                    {center.location}
                  </p>
                  <p className="text-white/60 text-xs">
                    {center.region}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ABROAD CENTERS */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-5 border-b border-white/10 pb-2 w-fit">
              Abroad Centers
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm text-white/70">
              {abroadCenters.map((center, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="font-medium text-white text-sm">
                    {center.location}
                  </p>
                  <p className="text-white/60 text-xs">
                    {center.country}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Information & Socials */}
          <div className="space-y-10 lg:pt-2">
            <div>
              <h3 className="font-heading font-semibold text-xl mb-8 text-primary-foreground border-b border-white/10 pb-3 w-fit">Information</h3>
              <ul className="space-y-4 text-sm text-white/70">
                {[
                  { name: "Privacy policy", icon: Shield, href: "/privacy-policy" },
                  { name: "Terms & conditions", icon: FileText, href: "/terms&conditions" },
                  { name: "Legal", icon: Scale, href: "/legal" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="hover:text-primary transition-colors flex items-center gap-3 group">
                      <span className="p-1.5 rounded-md bg-white/5 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-4 h-4 text-white/70 group-hover:text-primary" />
                      </span>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div>
              <h4 className="font-bold text-white mb-4 text-lg">Follow Us</h4>
              <div className="flex items-center gap-4">
                {[
                  {
                    name: "facebook",
                    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
                    color: "#1877F2",
                    href: "https://www.facebook.com/theregionalacademy/"
                  },
                  {
                    name: "instagram",
                    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                    color: "#E4405F",
                    href: "https://www.instagram.com/explore/locations/105783167627444/regional-academy/"
                  },
                  {
                    name: "x",
                    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                    color: "#FFFFFF",
                    href: "#"
                  },
                  {
                    name: "linkedin",
                    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                    color: "#0A66C2",
                    href: "https://www.linkedin.com/company/regionalacademy/"
                  },
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                    style={{ color: social.color }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.path} />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="font-bold text-white mb-3 text-lg">Get App</h4>
              <div className="bg-black/80 border border-white/20 rounded-xl p-3 w-[160px] cursor-pointer hover:bg-black transition-all hover:scale-105 shadow-lg group">
                {/* Placeholder for Google Play Badge logic or Image */}
                <div className="flex items-center gap-3">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-500 fill-current group-hover:animate-pulse">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm11.397 11.396L22.25 5.965c.426-.239.529-.813.2-1.18l-7.445 8.425zM15.007 13.21l7.444 8.425c.329-.367.226-.94-.2-1.18L15.007 13.21zM4.793 23.23l16.148-9.083L14.49 7.7 4.793.77A1.996 1.996 0 0 0 2 2.734v18.532c0 .937.644 1.765 1.543 2.734l1.25-1.77z" />
                  </svg>
                  <div className="text-[10px] leading-tight text-white">
                    <span className="block uppercase tracking-wider opacity-70 mb-0.5">Get it on</span>
                    <span className="text-base font-bold font-heading">Google Play</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FULL WIDTH SATELLITE MAP (REDUCED HEIGHT) */}
      <div className="w-full h-[240px] md:h-[300px] relative">
        <iframe
          src="https://maps.google.com/maps?q=Regional%20Academy%2C%20613%2F5636%2C%20Shining%20Villa%2C%201st%20Floor%20Jagamara%2C%20Bhubaneswar%2C%20Odisha%20751030&t=k&z=18&ie=UTF8&iwloc=&output=embed"
          className="absolute inset-0 w-full h-full"
          loading="lazy"
          title="Regional Academy Location"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-5 bg-black/30 backdrop-blur-sm">
        <p className="text-white/40 text-sm text-center px-4">
          Copyright © 2026 Regional Academy. All rights reserved.
        </p>
      </div>
    </footer>
  )
}