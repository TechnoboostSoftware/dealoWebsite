import React from "react";

const Testimonials: React.FC = () => {
  return (
    <section className="w-full bg-[#FFFBF2] py-10  overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-start">
          {/* Left Side: Title */}
          <div className="relative z-10 lg:sticky lg:top-32 pt-6 sm:pt-10">
            {/* Giant Quote Mark Background */}
            <div className="absolute -top-16 -left-6 sm:-top-10 sm:-left-6 text-[#FFE6A5] text-[160px] sm:text-[240px] leading-none font-serif font-black select-none z-[-1] opacity-60">
              “
            </div>

            <h2 className="text-4xl lg:text-[48px] font-extrabold text-brand-dark tracking-tight leading-[1.05] mb-6">
              Real merchants. Real users. Real savings.
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 font-medium max-w-md">
              Get inspired by these stories.
            </p>
          </div>

          {/* Right Side: Cards Grid */}
          <div className="flex flex-col gap-8 w-full">
            {/* Card 1: Pradeep */}
            <div className="self-end w-full lg:w-[80%]">
              <TestimonialCard
                quote="I saved ₹2,000 on my laptop just by browsing nearby stores."
                name="Pradeep"
                role="User"
              />
            </div>

            {/* Card 2: Anita */}
            <div className="self-start w-full lg:w-[70%] lg:mr-auto lg:ml-0 lg:my-4">
              <TestimonialCard
                quote="Posting my weekend offers on D-Lab doubled my customer visits."
                name="Anita"
                role="Boutique Owner"
              />
            </div>

            {/* Card 3: Ravi */}
            <div className="self-start w-full lg:w-[85%]">
              <TestimonialCard
                quote="It’s rewarding to help small shops grow digitally."
                name="Ravi"
                role="Agent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<{
  quote: string;
  name: string;
  role: string;
}> = ({ quote, name, role }) => (
  <div className="bg-white p-8 sm:p-8 rounded-xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-lg transition-shadow duration-300">
    <div className="flex gap-2">
      <div className="text-brand-yellow text-4xl font-serif font-black leading-none">
        “
      </div>
      <div>
        <p className="text-gray-800 text-lg font-normal mb-4 leading-relaxed">
          {quote}
        </p>
        <div className="flex items-center gap-1 text-base  font-bold">
          <span className="">{name},</span>
          <span className="">{role}</span>
        </div>
      </div>
    </div>
  </div>
);

export default Testimonials;
