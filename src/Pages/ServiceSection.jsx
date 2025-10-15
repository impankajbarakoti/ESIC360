import React, { useEffect } from "react";
import { Check } from "lucide-react"; // Using Lucide React for the checkmark icons
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS

// ServiceSection Component (using rafce pattern)
const ServiceSection = () => {
  // Image URL for the business team
  const teamImageUrl =
    "https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg";

  // Data for the bullet points
  const bulletPoints = [
    "The standard chunk of Lorem",
    "The standard chunk of Lorem",
    "The standard chunk of Lorem",
    "The standard chunk of Lorem",
    "The standard chunk of Lorem",
  ];

  // Initialize AOS on component mount
  useEffect(() => {
    AOS.init({
      duration: 1000, // Duration of the animation
      easing: "ease-in-out", // Easing effect
      once: true, // Ensures the animation happens only once
    });
  }, []);

  return (
    <div className="bg-white py-10 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Top Section: Two-Column Layout (Image and Text) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16 items-start">
          {/* Left Column: Image */}
          <div
            className="flex justify-center lg:justify-start"
            data-aos="fade-up" // AOS fade-up animation for image
          >
            <div className="w-full max-w-lg h-[400px] overflow-hidden shadow-xl">
              <img
                src={teamImageUrl}
                alt="Business team walking and smiling"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Text, Title & Bullet List */}
          <div
            className="flex flex-col text-center lg:text-left"
            data-aos="fade-up" // AOS fade-up animation for text content
          >
            <h2 className="text-3xl sm:text-4xl font-sans text-black font-bold mb-6">
              Equality & <span className="text-[#e61c52]">Diversity</span>
            </h2>

            {/* Main Text Block */}
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              The standard chunk of Lorem Ipsum used since the 1500s is
              reproduced below for those interested. The standard chunk of Lorem
              Ipsum is reproduced below for those interested. The standard chunk
              of Lorem Ipsum used since the 1500s is reproduced below for those
              interested.
            </p>

            {/* Checkmark List */}
            <ul className="space-y-3">
              {bulletPoints.map((point, index) => (
                <li key={index} className="flex items-start text-gray-700">
                  <Check className="w-5 h-5 text-red-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-base">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section: Full-Width Paragraph */}
      </div>
    </div>
  );
};

export default ServiceSection;
