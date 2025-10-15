import React from "react";

const BusinessJourney = () => {
  return (
    <div className="flex justify-center items-center py-12 px-4 bg-white">
      <div
        className="bg-[#DF1C4B] rounded-xl w-full max-w-6xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between"
        data-aos="fade-right"
        data-aos-duration="600"
      >
        {/* Left Content */}
        <div className="lg:w-1/2 w-full text-white px-4 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold ">
            Start your business journey <br /> better with Delaine
          </h2>
          <p className="text-sm md:text-base font-sebold">
            Schedule a 30 minutes free call with us and let’s discuss your
            priorities and goals.
          </p>
          <div className="flex  flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 w-full sm:w-full rounded-md text-gray-800 border border-white outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-white w-53 text-[#E91E63]  py-2 rounded-md font-semibold">
              Subscribe Now
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-10 lg:mt-0 lg:w-1/2 flex justify-center px-4">
          <img
            src="https://delaine.tech/wp-content/uploads/2023/11/side-img.png"
            alt="Email Icon"
            className="max-w-[220px] md:max-w-xs"
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessJourney;
