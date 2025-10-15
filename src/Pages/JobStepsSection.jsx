import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS

// JobStepsSection Component (using rafce pattern)
const JobStepsSection = () => {
  // Data for the three steps
  const steps = [
    {
      number: "01.",
      title: "Create An Account",
      description:
        "Post A Job To Tell Us About Your Project. We'll Quickly Match You With The Right Freelancers Find Place Best. Nor again is there anyone who loves.",
    },
    {
      number: "02.",
      title: "Search Jobs",
      description:
        "Post A Job To Tell Us About Your Project. We'll Quickly Match You With The Right Freelancers Find Place Best. Nor again is there anyone who loves.",
    },
    {
      number: "03.",
      title: "Save & Apply Jobs",
      description:
        "Post A Job To Tell Us About Your Project. We'll Quickly Match You With The Right Freelancers Find Place Best. Nor again is there anyone who loves.",
    },
  ];

  // Initialize AOS on component mount
  useEffect(() => {
    AOS.init({
      duration: 1000, // Default duration for animations
      easing: "ease-in-out",
      once: true, // This ensures the animation only happens once
    });
  }, []);

  return (
    <div className="bg-white py-20 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title Block */}
        <h2 className="text-4xl sm:text-5xl font-serif text-black font-bold mb-4">
          Choose What <span className="text-[#e61c52]">You Need</span>
        </h2>
        <p className="text-gray-600 text-base leading-relaxed mb-16 max-w-2xl mx-auto">
          At vero eos et accusamus et iusto odio dignissimos ducimus qui
          blanditiis praesentium voluptatum deleniti atque corrupti quos dolores
        </p>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-[#13383f] p-8 rounded-lg text-left border border-teal-700/50 shadow-2xl transition-all duration-300 hover:shadow-teal-500/30 hover:border-teal-700"
              data-aos="fade-right" // Apply fade-right animation
              data-aos-duration="600" // Duration of the animation (600ms)
            >
              {/* Number */}
              <p className="text-4xl font-serif font-bold text-teal-400 mb-4">
                {step.number}
              </p>

              {/* Title */}
              <h3 className="text-xl font-serif text-white font-semibold mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobStepsSection;
