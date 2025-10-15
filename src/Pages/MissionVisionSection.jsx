import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS styles

const missionVisionImageUrl =
  "https://images.pexels.com/photos/5717550/pexels-photo-5717550.jpeg";

const MissionVisionSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      easing: "ease-in-out",
      once: true, // Trigger animation only once
    });
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* =========== Left Content Column (Text) =========== */}
          <div className="text-center lg:text-left" data-aos="fade-left">
            <p className="text-sm font-semibold tracking-widest text-[#e61c52] uppercase mb-2">
              • OUR VISION / MISSION
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
              Empowering talent,{" "}
              <span className="text-[#e61c52]">shaping bright futures</span>
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl mb-8">
              We envision a world where businesses and individuals thrive
              together by connecting talent with opportunities that foster
              innovation, growth, and success.
            </p>
          </div>

          {/* =========== Right Content Column (Image) =========== */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="relative w-full h-[350px] md:h-[450px] max-h-[550px] rounded-xl overflow-hidden shadow-xl"
              data-aos="fade-left"
            >
              <img
                src={missionVisionImageUrl}
                alt="Two professionals reviewing documents"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* =========== Bottom Cards Section =========== */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
  {/* Mission Card */}
  <div
    className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 group transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl hover:border-transparent hover:bg-gradient-to-r hover:from-green-50 hover:via-green-100 hover:to-green-50"
    data-aos="fade-up"
  >
    <div className="flex items-start space-x-4">
      <div className="text-green-700 p-3 rounded-full bg-green-100 group-hover:bg-green-200 transition-colors duration-300">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m5.618-4.24A7.001 7.001 0 0012 3c-2.427 0-4.636.974-6.241 2.56L2 10.38V21h19v-9.62l-4.382-4.14z"
          ></path>
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-green-800 transition-colors duration-300">
          Our Mission
        </h3>
        <p className="text-gray-600">
          We nurture, develop, and upskill talent through learning and strategic training programs.
        </p>
      </div>
    </div>
  </div>

  {/* Vision Card */}
  <div
    className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 group transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:-rotate-1 hover:shadow-2xl hover:border-transparent hover:bg-gradient-to-r hover:from-green-50 hover:via-green-100 hover:to-green-50"
    data-aos="fade-left"
  >
    <div className="flex items-start space-x-4">
      <div className="text-green-700 p-3 rounded-full bg-green-100 group-hover:bg-green-200 transition-colors duration-300">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          ></path>
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-green-800 transition-colors duration-300">
          Our Vision
        </h3>
        <p className="text-gray-600">
          We envision a world where businesses and individuals thrive together by connecting talent with opportunities that foster innovation, growth, and success.
        </p>
      </div>
    </div>
  </div>

  {/* Values Card */}
  <div
    className="bg-whitep-6 rounded-xl shadow-lg border border-transparent group transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:rotate-2 hover:shadow-2xl hover:border-green-300 hover:bg-gradient-to-r hover:from-green-50 hover:via-green-100 hover:to-green-50"
    data-aos="fade-left"
  >
    <div className="flex items-start space-x-4">
      <div className="text-green-700 p-3 rounded-full bg-green-100 group-hover:bg-green-200 transition-colors duration-300">
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V4m0 12v4"
          ></path>
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-green-800 transition-colors duration-300">
          Our Values
        </h3>
        <p className="text-gray-600">
          We believe in a world where talent is nurtured, developed, and given opportunities to thrive through continuous learning.
        </p>
      </div>
    </div>
  </div>
</div>

      </div>
    </section>
  );
};

export default MissionVisionSection;
