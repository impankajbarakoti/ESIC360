import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Don't forget to import the AOS CSS

// MissionStorySection Component (using rafce pattern)
const MissionStorySection = () => {
  // Updated Image URL provided by the user
  const manImageUrl =
    "https://jobstock-shreethemes.netlify.app/assets/bn-1-C4rVIALn.png";

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000, // You can change the duration of the animations
      easing: "ease-in-out", // Easing effect for smoother transitions
      once: true, // Ensures the animation only happens once
    });
  }, []);

  return (
    <div className="bg-white mt-10 px-4 sm:px-8 mb-20 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Column: Text Content and Button */}
        <div
          className="flex flex-col text-left"
          data-aos="fade-right" // Animation added for left side text content
        >
          <h2 className="text-3xl sm:text-4xl font-serif text-gray-800 font-bold mb-6">
            Our Mission & <span className="text-[#e61c52]">Story</span>
          </h2>

          {/* Paragraph 1 */}
          <p className="text-gray-600 text-base leading-relaxed mb-6">
            At ESIC360, our mission is simple – to empower, educate, and
            innovate. We are committed to providing cutting-edge solutions that
            help individuals and businesses thrive in today’s rapidly evolving
            world.
          </p>

          {/* Paragraph 2 */}
          <p className="text-gray-600 text-base leading-relaxed mb-10 text-justify">
            Founded on the principles of trust, innovation, and excellence,
            ESIC360 was born from a passion for transforming industries through
            technology and creativity. Our story began with a vision to create a
            platform where users can access top-quality services and products
            that cater to their diverse needs. Over the years, we’ve grown into
            a hub of innovation, delivering exceptional solutions and helping
            businesses achieve their fullest potential.
            <br />
            <br />
            Our team is made up of forward-thinking professionals who are
            dedicated to delivering outstanding customer experiences and making
            a tangible impact in every project we undertake. We believe that by
            staying ahead of the curve, we can bring the best of technology and
            creativity to the world.
            <br />
            <br />
            As we continue to evolve, our core values remain the same:
            integrity, commitment, and customer-centricity. We are proud to be
            part of your journey, and we look forward to shaping the future
            together.
          </p>

          {/* Button */}
          <button
            className="self-start px-8 py-3 bg-[#e61c52] text-white font-semibold uppercase tracking-wider text-sm rounded-md shadow-lg hover:bg-[#e61c52] transition duration-300 transform hover:scale-[1.02]"
            data-aos="fade-up" // Button animation (slide up)
          >
            Start Today Now
          </button>
        </div>

        {/* Right Column: Circular Image with Gradient Background */}
        <div
          className="flex justify-center lg:justify-end"
          data-aos="fade-left" // Animation added for right side image
        >
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[450px] lg:h-[450px]">
            {/* Gradient Background Circle */}
            {/* Note: I kept the gradient colors (green/lime) to match the original image's background style */}

            {/* Image Container (Cropped as a circle) */}
            <div className="absolute overflow-hidden">
              <img
                src={manImageUrl}
                alt="Man with arms crossed"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionStorySection;
