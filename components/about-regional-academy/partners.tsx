"use client"

import { Building2 } from "lucide-react"

export function Partners() {
    return (
        <section className="py-16 md:py-24 bg-muted/20 border-t border-b border-border">
            <div className="container mx-auto px-4 max-w-7xl text-center">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-8">Who We Work With</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
                    We have established strong partnerships with prestigious universities and colleges across India and abroad.
                </p>

                {/* Partner Logos Grid (Placeholders for now, using names) */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70">
                    {[
                        "Kalinga Institute of Industrial Technology (KIIT)",
                        "Siksha 'O' Anusandhan (SOA)",
                        "Centurion University",
                        "C. V. Raman Global University",
                        "GIET University",
                        "Gandhi Institute for Technology (GIFT)",
                        "Silicon Institute of Technology",
                        "Trident Academy of Technology",
                        "NIST Berhampur",
                        "Sri Sri University"
                    ].map((name, i) => (
                        <div key={i} className="bg-white px-6 py-3 rounded-full border border-border shadow-sm flex items-center gap-2 font-medium text-sm text-foreground hover:shadow-md hover:scale-105 transition-all cursor-default">
                            <Building2 className="w-4 h-4 text-primary/50" />
                            {name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
