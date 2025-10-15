import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS

// RelatedServices Component (using rafce pattern)
const RelatedServices = () => {
  // Data for the service cards
  const services = [
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/5717509/pexels-photo-5717509.jpeg",
      title: "Equality & Diversity",
      description:
        "The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/3761509/pexels-photo-3761509.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      title: "Employee Manual Service",
      description:
        "The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.",
    },
    {
      id: 3,
      image:
        "https://images.pexels.com/photos/4145353/pexels-photo-4145353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      title: "Interviewing Service",
      description:
        "The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.",
    },
  ];

  // Initialize AOS on component mount
  useEffect(() => {
    AOS.init({
      duration: 1000, // Duration of the animation
      easing: "ease-in-out",
      once: true, // Ensures animation happens only once
    });
  }, []);

  return (
    <div className="bg-gray-50 py-5 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title and Subtitle */}
        <h3 className="text-4xl font-sans text-black font-bold mb-5 ">
          Related <span className="text-[#e61c52]">Services</span>
        </h3>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col items-center text-center group"
              data-aos="fade-right" // Added fade-right animation to each service card
            >
              {/* Image */}
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content Area */}
              <div className="p-6">
                <h3 className="text-xl font-sans text-gray-800 font-semibold mb-3 transition-colors duration-300 group-hover:text-[#e61c52]">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedServices;
