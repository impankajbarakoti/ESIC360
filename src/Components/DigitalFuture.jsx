import React from "react";
import { FiHeadphones, FiUserCheck } from "react-icons/fi"; // React icons

const DigitalFuture = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-12 bg-white">
      {/* Left Section */}
      <div className="relative w-full md:w-1/2 flex justify-center">
        {/* Main Person Image */}
        <img
          src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/a1-img-1.webp"
          alt="Person"
          className="w-full max-w-[380px] z-10"
        />

        {/* Chart Overlay */}
        <img
          src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/a1-il-2.webp"
          alt="Chart"
          className="absolute top-[55%] left-[58%] w-32 z-20"
        />

        {/* Twitter Card Overlay */}
        <img
          src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/a1-il-1.webp"
          alt="Chart"
          className="absolute top-[70%] right-[58%] w-52 h-32 z-20"
        />

        {/* Background Decoration */}
        <img
          src="https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/a1-il-3.webp"
          alt="Decor"
          className="absolute top-0 left-0 w-28 z-0"
        />
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 space-y-6 mb-10 md:mb-0">
        <p className="text-sm text-red-500 font-semibold uppercase">
          Who We Are
        </p>
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          We Develop & <br />
          <span>CrateDigital Future</span>
        </h2>
        <p className="text-gray-500">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur.
        </p>

        {/* Grid Section with Brands & Features */}
        <div className="grid grid-cols-3 gap-0 items-start">
          {/* Column 1 */}
          <div className="space-y-4">
            <img
              src="https://cdn.prod.website-files.com/63d1560e3e91473fb5143438/63e37a1858fecf1c58f451ee_Shopify_logo.svg"
              alt="Shopify"
              className="h-6"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgsRNP6KCv7f5PRtlRgKeQNzu4wvg2Sd0i1nzbG0ALVpn33SHnkybLTnhSdcQMywqFkwo&usqp=CAU"
              alt="Amazon"
              className="h-6"
            />
          </div>{" "}
          {/* Column 2 */}
          <div className="space-y-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
              alt="Alibaba"
              className="h-6"
            />
            <img
              src="https://www.bluebookservices.com/wp-content/uploads/2025/03/walmart-logo-2025-narrow-scaled-1.jpg"
              alt="Walmart"
              className="w-32"
            />
          </div>
          {/* Column 3 - Features */}
          <div className="pl-6 border-l border-gray-300 space-y-4">
            <div className="flex items-center gap-2">
              <FiHeadphones className="text-red-500 text-xl" />
              <p className="text-sm font-semibold">Customer Support</p>
            </div>
            <div className="flex items-center gap-2">
              <FiUserCheck className="text-red-500 text-xl" />
              <p className="text-sm font-semibold">Individual Approach</p>
            </div>
          </div>
        </div>

        {/* Button */}
        <button className="mt-6 bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-600 transition">
          Explore More →
        </button>
      </div>
    </section>
  );
};

export default DigitalFuture;
