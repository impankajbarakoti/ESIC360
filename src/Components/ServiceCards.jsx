//

import React, { useState } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const cards = [
  {
    id: 1,
    number: "01.",
    title: "WordPress & Marketing",
    category: "Customization",
    description:
      "We believe that great design should not be our download will start automatically in 3 to 5 seconds",
  },
  {
    id: 2,
    number: "02.",
    title: "Business Solutions",
    category: "Energy & Environment",
    description:
      "We believe that great design should not be our download will start automatically in 3 to 5 seconds",
  },
  {
    id: 3,
    number: "03.",
    title: "Digital Marketing",
    category: "Financial Service",
    description: "Digital marketing solutions with real-time results",
  },
];

const hoverImage =
  "https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/t3-img-1.webp";

const ServiceCards = () => {
  const [activeCard, setActiveCard] = useState(3);

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <p className="text-sm text-green-500 font-semibold uppercase">
        Welcome Creative Agency
      </p>
      <h2 className="text-4xl font-bold mb-10">
        Full Creative Services <br /> For You
      </h2>

      <div className="space-y-6">
        {cards.map((card) => {
          const isActive = activeCard === card.id;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setActiveCard(card.id)}
              className={`flex flex-col sm:flex-row justify-between items-center border rounded-xl cursor-pointer group relative overflow-hidden
                transition-all duration-500 ease-in-out ${
                  isActive
                    ? "border-green-500 shadow-2xl bg-white py-10 min-h-[240px]"
                    : "border-gray-200 bg-white py-6 min-h-[200px]"
                }`}
            >
              {/* Left: Number + Title/Info */}
              <div className="flex items-start gap-6 text-left w-full sm:w-auto">
                {/* Number */}
                <div
                  className={`text-2xl font-bold px-4 rounded-md shrink-0 ${
                    isActive
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {card.number}
                </div>

                {/* Title & Info */}
                <div className="flex flex-col">
                  <p className="text-base sm:text-lg uppercase font-semibold text-gray-500 mb-1">
                    {card.category}
                  </p>
                  <h3 className="text-2xl sm:text-5xl font-extrabold text-black mb-2">
                    {card.title}
                  </h3>

                  {isActive && (
                    <>
                      <p className="text-xs sm:text-sm font-semibold bg-green-100 inline-block px-2 py-1 rounded text-green-700 uppercase mb-1">
                        Client Name: ROMAN WILLMES
                      </p>
                      <p className="text-xs sm:text-sm font-semibold bg-green-100 inline-block px-2 py-1 rounded text-green-700 uppercase mb-2">
                        Value: $145
                      </p>
                      <div className="flex items-center gap-2"></div>
                    </>
                  )}
                </div>
              </div>

              {/* Right: Description or Hover Image */}
              <div className="w-full sm:w-[350px] h-[200px] flex items-center justify-center mt-4 sm:mt-0 transition-all duration-500 ease-in-out">
                {isActive ? (
                  <img
                    src={hoverImage}
                    alt="Hover"
                    className="max-w-full h-auto object-cover transform scale-100 rotate-0 transition-all duration-700 ease-in-out animate-scale-rotate-fade"
                  />
                ) : (
                  <p className="text-sm text-gray-500 text-left px-2 sm:px-0">
                    {card.description}
                  </p>
                )}
              </div>

              {/* Top-Right Icon */}
              <div className="absolute top-6 right-6">
                {isActive ? (
                  <FaArrowUpRightFromSquare className="text-green-500 text-lg" />
                ) : (
                  <FaArrowUpRightFromSquare className="text-gray-400 text-lg" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceCards;
