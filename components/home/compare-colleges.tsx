import { Search } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function CompareColleges() {
  // Shared input styling for consistency and reduced code
  const inputClasses = "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-shadow focus:shadow-md";

  const CollegeCard = ({ name }: { name: string }) => (
    <div className="group bg-card rounded-2xl overflow-hidden max-w-md w-full shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      {/* Image Header */}
      <div className="relative h-40 overflow-hidden">
        <Image
          src="/law-college-building-with-columns.jpg"
          alt="College"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Soft fade overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-card" />
      </div>

      {/* Card Content */}
      <div className="p-8">
        <h3 className="text-xl font-semibold text-foreground mb-6">
          Add College
        </h3>

        {/* Search */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              defaultValue={name}
              placeholder="Search college..."
              className={`${inputClasses} pl-11`}
            />
          </div>

          <Button
            className="px-5 py-6 rounded-xl font-semibold hover:bg-[var(--blue-hover)] active:scale-95"
          >
            + Add
          </Button>
        </div>

        {/* Course */}
        <select className={inputClasses}>
          <option>Select Course</option>
          <option>B.Tech</option>
          <option>MBA</option>
          <option>MBBS</option>
        </select>
      </div>
    </div>
  );

  return (
    <section className="relative py-28 bg-gradient-to-b from-muted to-background overflow-hidden">
      {/* Decorative blur */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-150 h-150 bg-primary/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="font-heading text-foreground mb-4">
            Compare Colleges
          </h2>
          <p className="text-muted-foreground text-lg">
            Compare courses, fees, placements & more
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <CollegeCard name="GIET College" />

          {/* VS Badge */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/40 blur-xl animate-pulse" />
            <div className="relative w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-xl">
              VS
            </div>
          </div>

          <CollegeCard name="" />
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <Button
            className="text-lg font-semibold px-14 py-6 rounded-2xl shadow-xl hover:bg-[var(--blue-hover)] hover:shadow-2xl active:scale-95"
          >
            Compare Colleges
          </Button>
        </div>
      </div>
    </section>
  );
}
