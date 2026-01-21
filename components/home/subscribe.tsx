import { Download } from "lucide-react"

export function Subscribe() {
  return (
    <section className="py-16 pt-0 md:pt-16">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="relative rounded-3xl bg-[linear-gradient(90deg,var(--blue),var(--light-blue),var(--dark-blue)),radial-gradient(circle_at_65%_50%,rgba(255,255,255,0.3),transparent_60%)]
  bg-blend-soft-light py-8 md:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[280px] px-6 lg:pl-16 lg:pr-0 md:mr-[-50px]">

            {/* LEFT CONTENT */}
            <div className="text-white max-w-xl">
              <h2 className="font-heading text-white mb-4">
                Subscribe For Regular Alerts
              </h2>

              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-foreground font-medium px-8 py-4 rounded-full hover:scale-105 transition">
                  Subscribe Now
                </button>

                <a
                  href="/download/ra_brochure.pdf"
                  download="Regional_Academy_Brochure.pdf"
                  className="bg-transparent border-2 border-white text-white font-medium px-8 py-4 rounded-full hover:bg-white/10 hover:scale-105 transition flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Brochure
                </a>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex justify-end">
              <img
                src="/subscribe-image.svg"
                alt="Subscribe illustration"
                className="w-full mt-[30px] md:mt-[-45px] h-[220] md:h-[420]"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}