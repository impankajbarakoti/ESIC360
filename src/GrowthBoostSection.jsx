import React from "react";

const GrowthBoostSection = () => {
  return (
    <section className="bg-[#fff9fb] py-10 px-6 md:px-20 lg:px-32">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Left Image - with fade-up AOS */}
        <div className="flex justify-center w-full md:w-1/2" data-aos="fade-up">
          <img
            src="https://delaine.tech/wp-content/uploads/2023/11/Group-1000005669fdscxdcx.png"
            alt="Team collaboration"
            className="rounded-3xl max-w-full h-auto"
          />
        </div>

        {/* Right Text Content - with fade-right AOS */}
        <div className="w-full md:w-1/2 space-y-6">
          <p
            className="text-sm font-bold uppercase tracking-wider text-gray-700"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            WHO WE ARE
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            We Boost The Growth for Startup to Fortune 500 Companies
          </h2>

          <p
            className="text-gray-600 text-base md:text-lg"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            Turn your ideas into reality with our customer-centric design and
            top-notch software development services. We speed up your journey
            with scalable digital solutions, whether you’re starting from
            scratch, giving a facelift, or adding new features.
          </p>

          <button
            className="bg-rose-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-rose-700 transition"
            
          >
            Know More
          </button>
        </div>
      </div>
    </section>
  );
};

export default GrowthBoostSection;
