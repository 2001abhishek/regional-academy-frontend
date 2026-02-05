"use client"

import Image from "next/image"
import { motion, useAnimation } from "framer-motion"
import { useEffect } from "react"

const partners = [
  {
    name: "Kalinga Institute of Industrial Technology (KIIT)",
    logo: "/logos/kiit.png",
    href: "https://kiit.ac.in",
  },
  {
    name: "Siksha 'O' Anusandhan (SOA)",
    logo: "/logos/soa.png",
    href: "https://www.soa.ac.in",
  },
  {
    name: "Centurion University of Technology & Management",
    logo: "/logos/centurion.png",
    href: "https://cutm.ac.in",
  },
  {
    name: "C. V. Raman Global University",
    logo: "/logos/cvraman.png",
    href: "https://cgu-odisha.ac.in",
  },
  {
    name: "GIET University",
    logo: "/logos/giet.png",
    href: "https://www.giet.edu",
  },
  {
    name: "Gandhi Institute for Technology (GIFT)",
    logo: "/logos/gift.png",
    href: "https://www.gift.edu.in",
  },
  {
    name: "Silicon Institute of Technology",
    logo: "/logos/silicon.png",
    href: "https://www.silicon.ac.in",
  },
  {
    name: "Trident Academy of Technology",
    logo: "/logos/trident.png",
    href: "https://trident.ac.in",
  },
  {
    name: "NIST Berhampur",
    logo: "/logos/nist.png",
    href: "https://nist.edu",
  },
  {
    name: "Sri Sri University",
    logo: "/logos/srisri.png",
    href: "https://srisriuniversity.edu.in",
  },
]

export default function PartnersSlider() {
  const controls = useAnimation()

  useEffect(() => {
    controls.start({
      x: ["0%", "-50%"],
      transition: {
        repeat: Infinity,
        duration: 28,
        ease: "linear",
      },
    })
  }, [controls])

  return (
    <section className="py-16 md:py-20 bg-white overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-10 px-4">
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#252641]">
          Who We Work With
        </h2>
        <p className="mt-2 text-sm md:text-base text-muted-foreground font-poppins">
          Trusted academic partners across India & abroad
        </p>
      </div>

      {/* Slider */}
      <motion.div
        className="
          grid grid-rows-2 grid-flow-col md:flex md:flex-nowrap
          gap-6
          w-max
          px-4
        "
        animate={controls}
        onMouseEnter={() => controls.stop()}
        onMouseLeave={() =>
          controls.start({
            x: ["0%", "-50%"],
            transition: {
              repeat: Infinity,
              duration: 28,
              ease: "linear",
            },
          })
        }
      >
        {[...partners, ...partners].map((uni, index) => (
          <a
            key={index}
            href={uni.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <motion.div
              whileHover={{ scale: 1.08, y: -6 }}
              className="
                w-[220px] h-[140px]
                md:w-[240px] md:h-[150px]
                rounded-2xl
                backdrop-blur-xl
                bg-white/60
                border border-white/40
                shadow-lg
                flex flex-col
                items-center
                justify-center
                text-center
                transition-all
              "
            >
              <Image
                src={uni.logo}
                alt={uni.name}
                width={90}
                height={90}
                className="object-contain mb-2"
              />
              <span className="text-sm font-medium font-poppins text-[#252641] px-3">
                {uni.name}
              </span>
            </motion.div>
          </a>
        ))}
      </motion.div>
    </section>
  )
}
