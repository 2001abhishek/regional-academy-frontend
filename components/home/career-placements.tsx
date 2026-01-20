import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function CareerPlacements() {
  // Define the list items
  const careerItems = [
    { title: 'Expert Career Guidance', description: 'Lorem ipsum dolar sit amet ipsum dolar' },
    { title: 'Admission Support', description: 'Lorem ipsum dolar sit amet ipsum dolar' },
    { title: 'Internships & Job', description: 'Customized to your unique needs.' },
    { title: 'High placement success rate', description: 'Robust protection for your assets.' },
  ];

  return (
    // Main background color from the image
    <section className="py-16 bg-[#fff] relative
          before:content-['']
          before:absolute before:inset-0
          before:bg-[url('/bg-type-2.svg')]
          before:bg-[length:35%]
          before:bg-left-top
          before:bg-no-repeat
          before:z-[0]
          after:content-['']
          after:absolute before:inset-0
          after:bg-[#F2F2F2]
          after:bottom-[45px]
          after:right-[0]
          after:rounded-[36px]
          after:w-[50%]
          after:h-[250px]
          after:z-[0]
          ">
        <div className="container mx-auto px-4 max-w-screen-xl relative z-[1]">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left Content Area */}
            <div className="lg:w-1/2 flex flex-col justify-center">
              <span className="text-[#5B72EE] text-sm font-medium mb-2">Your success story starts here</span>
              <h2 className="font-heading text-[#252641] mb-3">Career Placements</h2>
              <p className="text-[#848D9B] text-lg mb-8">Get placed in top universities worldwide</p>

              {/* List of features */}
              <ul className="space-y-6 mb-10">
                {careerItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    {/* Custom bullet point style matching the image */}
                    <div className="relative w-2 h-2 bg-[#5B72EE] rounded-full mt-2 mr-4 flex-shrink-0
             before:content-['']
             before:absolute before:inset-0
             before:rounded-full
             before:bg-[#5B72EE]
             before:animate-ping"
/>
                    <div>
                      <h4 className="text-lg font-semibold text-[#252641]">{item.title}</h4>
                      <p className="text-[#848D9B] text-base mt-1">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Call to Action Button */}
              <button role='button' className="bg-[#5B72EE] text-white cursor-pointer px-8 py-3 rounded-[10px] font-medium shadow-lg hover:bg-[#4a61dd] transition-colors self-start flex items-center group">
                Start Your Journey
              </button>
            </div>

            {/* Right Image Area */}
            <div className="lg:w-1/2 relative h-96 lg:h-auto">
              <Image
                src="/career-placements-img.png" // Replace with your actual image path
                alt="Students with books"
                layout="fill"
                objectFit="cover"
                className="object-cover rounded-[36px]"
                priority
              />
            </div>
          </div>
        </div>
    </section>
  );
}