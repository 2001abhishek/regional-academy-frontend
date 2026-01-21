import { Calendar, Grid } from "lucide-react"

export function NewsBlogs() {
  const blogs = Array.from({ length: 3 }).map(() => ({
    title:
      "MHT CET Registration on January 1, 2026: Check MHT CET Login, Live Updates & Direct Link @mahacet.org",
    category: "Exam Alerts",
    date: "Jan 2, 2026",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
    image: "/blog.jpg",
  }))

  return (
    <section className="py-16 bg-background">
      <div className="container max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="font-heading text-foreground">
              Top News / Blogs
            </h2>
            <p className="text-muted-foreground mt-1">
              Explore our News & Blogs
            </p>
          </div>

          <button role="button" type="button" className="heading-button border-foreground hover:border-primary text-foreground transition">
            All News And Blogs
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl shadow-lg shadow-[#eef1ff] overflow-hidden hover:shadow-xl transition cursor-pointer"
            >
              {/* Image */}
              <div className="p-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-xl w-full h-[220px] object-cover"
                />
              </div>

              {/* Content */}
              <div className="px-6 pb-6">
                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-primary mb-4">
                  <div className="flex items-center gap-2">
                    <Grid className="w-4 h-4" />
                    <span>{item.category}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-foreground leading-snug mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}