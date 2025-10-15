import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const GrowBusiness = () => {
  return (
    <section className="bg-[#0f0f0f] text-white px-6 md:px-16 py-16 relative overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="w-full md:w-1/2 space-y-6 relative z-10">
          <p className="text-sm text-red-500 font-semibold uppercase">
            Who We Are
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Growt Your Business <br /> Expert Sales
          </h2>

          <p className="text-gray-300">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </p>

          {/* Features with Certified badge on left */}
          <div className="flex flex-col sm:flex-row gap-6 mt-6 items-start">
            {/* Certified badge */}
            <img
              src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/s2-check-icon.webp"
              alt="Certified"
              className="w-24 shrink-0"
            />

            {/* Feature list */}
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-red-500" />
                <p>692% Campaign ROI Exceeds</p>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-red-500" />
                <p>8x The Number Of Keywords Sending</p>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-red-500" />
                <p>296% Increase In Organic Traffic</p>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-red-500" />
                <p>Sed Ut Perspiciatis Unde</p>
              </div>
            </div>
          </div>

          {/* Explore Button */}
          <button className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-2 rounded-full text-sm font-semibold mt-6">
            Explore More →
          </button>
        </div>

        {/* Right Phone Section */}
        <div className="w-full md:w-1/2 relative flex items-center justify-center z-10 mt-10 md:mt-0">
          {/* Phone BG Icon Ring */}
          <img
            src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/s2-all-icon.webp"
            alt="Icons"
            className="absolute -mt-10 left-1/2 -translate-x-1/2 w-[100%] max-w-[500px]  z-0"
          />

          {/* Phone Image */}
          <img
            src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/s2-mobile-hand.webp"
            alt="Phone"
            className="relative w-[280px] md:w-[420px] md:-mb-50  -mb-20 h-[430px]"
          />

          {/* Floating Stat Badges */}
          <div className="absolute top-[2%] right-[25%] bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-20">
            ❤️ 999
          </div>
          <div className="absolute bottom-[10%] right-[10%] flex flex-col items-start text-red-500 font-bold text-2xl space-y-4 z-20">
            <div>
              12k
              <p className="text-xs text-white font-normal">
                Duis aute irure dolor in fot
              </p>
            </div>
            <hr className="w-10 border-t border-red-500 my-1" />
            <div>
              0%
              <p className="text-xs text-white font-normal">
                Duis aute irure dolor in fot
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative pattern (optional) */}
      <div className="absolute inset-0 z-0 bg-[url('https://themexriver.com/wp/choicy-wp/wp-content/themes/choicy/assets/images/shape/shape-8.png')] bg-no-repeat bg-cover opacity-10" />
    </section>
  );
};

export default GrowBusiness;
