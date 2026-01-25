import { Search } from "lucide-react";
import Image from "next/image";

export function CompareColleges() {
  const CollegeCard = ({ name }: { name: string }) => (
    <div
      className="group bg-white rounded-2xl overflow-hidden max-w-md w-full
                 shadow-xl transition-all duration-300
                 hover:-translate-y-1
                 hover:shadow-[0_20px_50px_rgba(79,108,255,0.25)]"
    >
      {/* Image Header */}
      <div className="relative h-40 overflow-hidden">
        <Image
          src="/law-college-building-with-columns.jpg"
          alt="College"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Soft fade */}
        <div className="absolute inset-0 bg-linear-to-b from-black/15 via-transparent to-white" />
      </div>

      {/* Card Content */}
      <div className="p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          Add College
        </h3>

        {/* Search */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              defaultValue={name}
              placeholder="Search college..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200
                         focus:outline-none focus:ring-2 focus:ring-primary
                         transition-shadow focus:shadow-md"
            />
          </div>

          <button
            className="bg-primary text-white px-5 py-3 rounded-xl font-semibold
                       transition-all duration-200
                       hover:shadow-[0_8px_25px_rgba(79,108,255,0.45)]
                       active:scale-95"
          >
            + Add
          </button>
        </div>

        {/* Course */}
        <select
          className="w-full px-4 py-3 rounded-xl border border-gray-200
                     focus:outline-none focus:ring-2 focus:ring-primary
                     transition-shadow focus:shadow-md"
        >
          <option>Select Course</option>
          <option>B.Tech</option>
          <option>MBA</option>
          <option>MBBS</option>
        </select>
      </div>
    </div>
  );

  return (
    <section className="relative py-28 bg-linear-to-b from-[#f7f9ff] to-white overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2
                w-150 h-150 bg-primary/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Compare Colleges
          </h2>
          <p className="text-gray-500 text-lg">
            Compare courses, fees, placements & more
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <CollegeCard name="GIET College" />

          {/* VS */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/40 blur-xl animate-pulse" />
            <div
              className="relative w-16 h-16 rounded-full bg-primary text-white
                         flex items-center justify-center font-bold text-lg shadow-xl"
            >
              VS
            </div>
          </div>

          <CollegeCard name="" />
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <button
            className="relative bg-primary text-white text-lg font-semibold
                       px-14 py-4 rounded-2xl shadow-xl
                       transition-all duration-300
                       hover:shadow-[0_20px_60px_rgba(79,108,255,0.5)]
                       active:scale-95"
          >
            Compare Colleges
          </button>
        </div>
      </div>
    </section>
  );
}
