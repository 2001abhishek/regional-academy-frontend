import Link from "next/link"
import Image from "next/image"
import { MapPin, Shield, FileText, Scale, HelpCircle } from "lucide-react"

export function Footer() {
  return (
    <footer
      className="text-white flex flex-col"
      style={{
        background: "linear-gradient(180deg, var(--dark-blue) 0%, #000431 100%)",
      }}
    >
      <div className="container max-w-screen-xl mx-auto px-4 py-10 md:py-12 lg:py-10 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-8 mb-8">

          {/* About & Socials */}
          <div className="space-y-6">
            <div className="mb-2">
              <Image
                src="/trademarks/regional_academy_illustrator.svg"
                alt="Regional Academy Trademark"
                width={150}
                height={50}
                className="h-30 w-auto object-contain brightness-0 invert"
              />
            </div>

            <h3 className="font-heading font-semibold text-xl mb-4 text-primary-foreground hidden">Main headquarters</h3>
            <div className="flex gap-3 text-white/70 text-sm leading-relaxed">
              <MapPin className="w-5 h-5 shrink-0 text-primary mt-1" />
              <p>
                123 Education Lane, Knowledge Park III, Greater Noida, Uttar Pradesh 201306, India
              </p>
            </div>
            <div className="flex items-center gap-3">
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
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all hover:scale-105"
                  style={{ color: social.color }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </div>
            {/* Direct Contact Info */}
            <div className="space-y-1 text-sm text-white/60">
              <p>📞 06743586108</p>
              <p>✉️ regionalacademyedu@gmail.com</p>
            </div>
          </div>

          {/* Regional Centers Column 1 */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-4 text-primary-foreground flex items-center gap-2">
              Regional Centers
            </h3>
            <div className="space-y-4 text-sm text-white/70">
              <div className="space-y-1">
                <p className="font-bold text-white">Mumbai, Maharashtra</p>
                <p>Regional Center - West</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Visakhapatnam, Andhra Pradesh</p>
                <p>Regional Center - South East</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Delhi</p>
                <p>Regional Center - North</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Patna, Bihar</p>
                <p>Regional Center - East</p>
              </div>
            </div>
          </div>

          {/* Regional Centers Column 2 */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-4 text-primary-foreground flex items-center gap-2 invisible select-none">
              Regional Centers
            </h3>
            <div className="space-y-4 text-sm text-white/70">
              <div className="space-y-1">
                <p className="font-bold text-white">Ranchi, Jharkhand</p>
                <p>Regional Center - Jharkhand</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Jaipur, Rajasthan</p>
                <p>Regional Center - Rajasthan</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Kolkata, West Bengal</p>
                <p>Regional Center - East</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white">Chennai, Tamil Nadu</p>
                <p>Regional Center - South</p>
              </div>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-4 text-primary-foreground">Information</h3>
            <ul className="space-y-3 text-sm text-white/70">
              {[
                { name: "Privacy policy", icon: Shield, href: "/privacy-policy" },
                { name: "Terms & conditions", icon: FileText, href: "/terms&conditions" },
                { name: "Legal", icon: Scale, href: "/legal" },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-primary transition-colors flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-white/50" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <h4 className="font-bold text-white mb-2">Get App</h4>
              <div className="bg-black/80 border border-white/20 rounded-md p-2 w-[140px] cursor-pointer hover:bg-black transition-colors">
                {/* Placeholder for Google Play Badge logic or Image */}
                <div className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-green-500 fill-current">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm11.397 11.396L22.25 5.965c.426-.239.529-.813.2-1.18l-7.445 8.425zM15.007 13.21l7.444 8.425c.329-.367.226-.94-.2-1.18L15.007 13.21zM4.793 23.23l16.148-9.083L14.49 7.7 4.793.77A1.996 1.996 0 0 0 2 2.734v18.532c0 .937.644 1.765 1.543 2.734l1.25-1.77z" />
                  </svg>
                  <div className="text-[10px] leading-tight text-white">
                    <span className="block uppercase tracking-wider">Get it on</span>
                    <span className="text-sm font-bold">Google Play</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-6 bg-black/20 backdrop-blur-sm">
        <p className="text-white/40 text-sm text-center px-4">
          Copyright © 2026 Regional Academy. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
