import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const TrafficCard = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div
      className="flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 py-12"
      ref={ref}
    >
      {/* Left Side - Image */}
      <div className="relative w-full lg:w-1/2 mb-10 lg:mb-0 flex justify-center">
        {/* Decorative Round Icons */}
        <img
          src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/s2-all-icon.webp"
          alt="Decorative"
          className="absolute w-[120%] max-w-[400px] top-0 left-1/2 transform -translate-x-1/2 -z-10"
        />
        {/* Girl Image */}
        <img
          src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/r2-img-1.webp"
          alt="Girl"
          className="relative z-10 max-w-[300px]"
        />
        {/* Like Bubble */}
        <div className="absolute top-2 left-12 bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1 text-sm font-medium text-red-500">
          ❤️ 999
        </div>
      </div>

      {/* Right Side - Content */}
      <div className="w-full lg:w-1/2 space-y-5 text-center lg:text-left">
        <p className="text-sm text-red-500 font-semibold uppercase">
          Professional Approach
        </p>
        <h2 className="text-4xl font-bold leading-tight">
          Generate 100% Traffic <br /> On Your Website
        </h2>
        <p className="text-gray-500 text-sm">
          Quisquam est, qui dolorem ipsum quia dolor sit amet, consecte adipisci
          velit, sed quia non numquam eius modi tempora.
        </p>

        <ul className="space-y-2 text-sm text-gray-700 font-medium">
          <li>✅ Evolving Customer Expectations</li>
          <li>✅ Automated And Paperlees Eamless</li>
        </ul>

        {/* Stats in 2 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          {/* Stat 1 */}
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20">
              <div className="w-full h-full rounded-full border-4 border-orange-500 border-t-transparent animate-spin-slow" />
              <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">
                {inView && <CountUp end={90} duration={2} />}%
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium">
              Client Satisfied
            </p>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20">
              <div className="w-full h-full rounded-full border-4 border-orange-500 border-t-transparent animate-spin-slow" />
              <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">
                {inView && <CountUp end={90} duration={2} />}%
              </div>
            </div>
            <p className="text-sm text-gray-600 font-medium">
              Finance Consulting
            </p>
          </div>
        </div>

        {/* Button */}
        <div className="pt-4">
          <button className="bg-red-500 text-white px-6 py-2 rounded-full hover:bg-black transition-all duration-300">
            Explore More →
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrafficCard;
