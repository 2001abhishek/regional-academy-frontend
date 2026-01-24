import { Search, Building2 } from "lucide-react";
import Image from "next/image";

export function CompareColleges() {
  const CollegeCard = ({ name, course }: { name: string, course: string }) => (
    <div className="bg-card rounded-xl shadow-2xl overflow-hidden max-w-lg md:min-h-[285px] mx-auto w-full">
      <div className="relative h-[285px] justify-center">
        <Image
          src="/law-college-building-with-columns.jpg" // Example image URL
          alt="College Building"
          fill // Modern Next.js prop
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[var(--overlay-dark)]/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-primary/60 h-[calc(100%-8px)] w-[calc(100%-8px)] top-[4px] left-[4px] rounded-xl" />

        {/* Text and input field container within the image area */}
        <div className="absolute inset-0 p-6 flex flex-col justify-center">
          <p className="flex items-center text-sm font-semibold text-white mb-3 shadow-sm">
            <Building2 className="h-4 w-4 mr-2" />
            Add College
          </p>
          <div className="flex items-center space-x-2 bg-white rounded-lg p-1 shadow-lg">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search College"
                className="w-full pl-10 pr-2 py-2 border-none focus:outline-none text-sm font-medium"
                defaultValue={name} // Pre-filled as in the image
              />
            </div>
            <input
              type="text"
              placeholder="Course"
              className="w-24 px-2 py-2 border-none focus:outline-none text-sm text-muted-foreground hidden sm:block"
              defaultValue={course} // Pre-filled as in the image
            />
            <button role="button" className="bg-primary text-primary-foreground px-4 cursor-pointer py-2 rounded-md hover:bg-[var(--blue-hover)] transition-colors text-sm font-medium whitespace-nowrap">
              + Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    // The background color matches the purple tint around the card in the image
    <section className="relative bg-gradient-to-r from-[var(--dark-blue)] to-[var(--overlay-dark)] py-16 flex flex-col items-center justify-center font-sans">
      <div className="absolute top-0 left-0 w-[40%] h-[420px] z-[0] bg-gradient-to-r from-[var(--dark-blue)] to-primary/10 rounded-br-[100%] opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-[40%] h-[420px] z-[0] bg-gradient-to-r from-[var(--dark-blue)] to-[var(--overlay-dark)]/10 rounded-tl-[100%] opacity-50"></div>
      <div className="w-full max-w-7xl px-4 relative z-[1]">
        <div className="text-center mb-10">
          <h2 className="font-heading text-white mb-3">Compare Colleges</h2>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          <CollegeCard name="GIET College" course="Course" />

          {/* VS Icon in the middle */}
          <div className="flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-xl my-4 lg:my-0 flex-shrink-0">
            <img src="/vs-img.svg" alt="VS" className="w-80 h-80 object-contain" />
          </div>

          <CollegeCard name="Add College" course="Course" />
        </div>

        {/* Bottom "Compare Colleges" button */}
        <div className="text-center mt-12">
          <button className="bg-white text-primary font-semibold py-3 px-8 rounded-[10px] shadow-lg hover:bg-gray-100 transition-colors cursor-pointer">
            Compare Colleges
          </button>
        </div>
      </div>
    </section>
  );
}