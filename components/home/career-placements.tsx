import Image from 'next/image';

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
    <section className="py-10 md:py-14 lg:py-16 bg-background relative
          before:content-['']
          before:absolute before:inset-0
          before:bg-[url('/bg-type-2.svg')]
          before:bg-[length:60%] md:before:bg-[length:45%] lg:before:bg-[length:35%]
          before:bg-left-top
          before:bg-no-repeat
          before:z-[0]
          after:content-['']
          after:absolute before:inset-0
          after:bg-[var(--section-bg-alt)]
          after:bottom-[20px] md:after:bottom-[35px] lg:after:bottom-[45px]
          after:right-[0]
          after:rounded-[20px] md:after:rounded-[28px] lg:after:rounded-[36px]
          after:w-[90%] md:after:w-[60%] lg:after:w-[50%]
          after:h-[180px] md:after:h-[220px] lg:after:h-[250px]
          after:z-[0]
          after:hidden sm:after:block
          ">
      <div className="container mx-auto px-4 max-w-screen-xl relative z-[1]">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Left Content Area */}
          <div className="lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
            <span className="text-primary text-xs md:text-sm font-medium mb-1 md:mb-2">Your success story starts here</span>
            <h2 className="font-heading text-xl md:text-2xl lg:text-3xl text-foreground mb-2 md:mb-3">Career Placements</h2>
            <p className="text-muted-foreground text-sm md:text-base lg:text-lg mb-6 md:mb-8">Get placed in top universities worldwide</p>

            {/* List of features */}
            <ul className="space-y-4 md:space-y-5 lg:space-y-6 mb-6 md:mb-8 lg:mb-10">
              {careerItems.map((item, index) => (
                <li key={index} className="flex items-start">
                  {/* Custom bullet point style matching the image */}
                  <div className="relative w-2 h-2 bg-primary rounded-full mt-1.5 md:mt-2 mr-3 md:mr-4 flex-shrink-0
             before:content-['']
             before:absolute before:inset-0
             before:rounded-full
             before:bg-primary
             before:animate-ping"
                  />
                  <div>
                    <h4 className="text-sm md:text-base lg:text-lg font-semibold text-foreground">{item.title}</h4>
                    <p className="text-muted-foreground text-xs md:text-sm lg:text-base mt-0.5 md:mt-1">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Call to Action Button */}
            <button role='button' className="bg-primary text-primary-foreground cursor-pointer px-6 md:px-8 py-2.5 md:py-3 rounded-lg md:rounded-[10px] text-sm md:text-base font-medium shadow-lg hover:opacity-90 transition-colors self-start flex items-center group">
              Start Your Journey
            </button>
          </div>

          {/* Right Image Area */}
          <div className="lg:w-1/2 relative h-56 sm:h-72 md:h-80 lg:h-auto order-1 lg:order-2">
            <Image
              src="/career-placements-img.png" // Replace with your actual image path
              alt="Students with books"
              fill
              className="object-cover rounded-2xl md:rounded-3xl lg:rounded-[36px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}