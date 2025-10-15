import React from "react";

const PortfolioSection = () => {
  return (
    <div className="bg-[#f9f9f9] py-16 px-4 md:px-10 text-center">
      {/* Heading */}
      <p className="text-sm text-red-500 font-semibold uppercase mb-2">
        Our Portfolio
      </p>
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        We Are A Creative Digital <br className="hidden md:block" />
        Marketing Agency
      </h2>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {/* Image 1 */}
        <div className="relative w-full h-80 overflow-hidden rounded-xl">
          <img
            src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/p2-img-1.webp"
            alt="Image 1"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Image 2 with Overlay */}
        <div className="relative w-full h-80 overflow-hidden rounded-xl shadow-lg">
          <img
            src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/p2-img-2.webp"
            alt="Image 2"
            className="w-full h-full object-cover"
          />
          {/* Overlay Button */}
          <div className="absolute bottom-4 left-4 bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 text-left">
            <div>
              <p className="text-xs text-orange-500 font-semibold uppercase">
                Pricing Packages
              </p>
              <p className="font-bold text-lg">Pecies Today</p>
            </div>
            <span className="ml-2 bg-white text-black rounded-full w-7 h-7 flex items-center justify-center text-sm">
              →
            </span>
          </div>
        </div>

        {/* Image 3 */}
        <div className="relative w-full h-80 overflow-hidden rounded-xl">
          <img
            src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/p2-img-3.webp"
            alt="Image 3"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Image 4 */}
        <div className="relative w-full h-80 overflow-hidden rounded-xl">
          <img
            src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/p2-img-4.webp"
            alt="Image 4"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Underline */}
      <div className="w-16 h-1 bg-orange-500 mx-auto mt-12 rounded-full"></div>
    </div>
  );
};

export default PortfolioSection;
