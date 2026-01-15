
export function Subscribe() {
  return (
    <section className="py-16">
      <div className="container max-w-screen-xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5A6FF0] via-[#3FA9E5] to-[#1CB5E0]">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[280px] px-8 py-12 lg:px-16">
            
            {/* LEFT CONTENT */}
            <div className="text-white max-w-xl">
              <h2 className="font-heading text-[28px] lg:text-[32px] font-bold text-[#fff] mb-4">
                Subscribe For Regular Alerts
              </h2>

              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor
              </p>

              <button className="bg-white text-[#252641] font-medium px-8 py-4 rounded-full hover:scale-105 transition">
                Subscribe Now
              </button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative hidden lg:flex justify-end">
              <img
                src="/subscribe-image.svg"
                alt="Subscribe illustration"
                className="max-w-[360px] w-full"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}