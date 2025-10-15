import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  FaMobileAlt,
  FaGlobe,
  FaCode,
  FaPencilRuler,
  FaLink,
  FaUserTie,
} from "react-icons/fa";

const services = [
  {
    icon: <FaMobileAlt className="text-red-500 w-5 h-5" />,
    title: "Mobile App Development",
    description:
      "Empower your journey through the dynamic mobile landscape with our tailored mobile app development service.",
  },
  {
    icon: <FaGlobe className="text-red-500 w-5 h-5" />,
    title: "Web Development",
    description:
      "Elevate your online presence with our cutting-edge website maintenance services. We guarantee your website stays up-to-date, secure.",
  },
  {
    icon: <FaCode className="text-red-500 w-5 h-5" />,
    title: "Devops",
    description:
      "Our successful DevOps strategies adhere to a practical, transparent, top-down approach. This involves aligning with the company’s vision.",
  },
  {
    icon: <FaPencilRuler className="text-red-500 w-5 h-5" />,
    title: "UI/UX",
    description:
      "Embark on a visual journey with our UI/UX services, where design meets delight. Elevate your user experience and transform digital!",
  },
  {
    icon: <FaLink className="text-red-500 w-5 h-5" />,
    title: "Blockchain",
    description:
      "Discover the magic in our blockchain services, where cutting-edge technology intertwines with digital integrity.",
  },
  {
    icon: <FaUserTie className="text-red-500 w-5 h-5" />,
    title: "Hire Dedicated Developer",
    description:
      "Explore tech brilliance without developer hiring – tap into Python, Java, and more. Craft your dream team with flexible!",
  },
];

export default function ServicesSection() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 relative">
      {/* Left content and image container */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start relative">
        {/* Left Text block */}
        <div className="md:w-1/2 max-w-xl">
          <h2 className="font-bold text-lg md:text-xl xl:text-4xl leading mb-3">
            We provide a variety of services <br /> tailored to meet your
            requirements.
          </h2>
          <p className="text-xs md:text-sm text-gray-700 max-w-md">
            With the latest industry standards and best-in-class <br />
            execution, we offer best-in Services at a lower cost <br /> with
            future-proof continued growth and success <br /> for your business.
          </p>
        </div>

        {/* Right Image with pink shape overlays */}
        <div
          data-aos="fade-left"
          className="relative mt-8 md:mt-0 md:w-1/2 flex justify-end"
        >
          <div className="relative w-48 md:w-64 lg:w-72 xl:w-[700px]">
            <img
              src="https://delaine.tech/wp-content/uploads/2023/11/djksxnadsxzsdc.jpg"
              alt="Guy in yellow"
              className="rounded-lg object-cover w-full h-full relative z-10"
              draggable={false}
            />
            {/* Pink shape overlays */}
            <svg
              className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="30" cy="30" r="4" fill="#ec4899" />
              <circle cx="160" cy="20" r="10" fill="#ec4899" opacity="0.3" />
              <circle cx="130" cy="90" r="3" fill="#ec4899" />
              <circle cx="50" cy="160" r="7" fill="#ec4899" opacity="0.2" />
              <circle cx="180" cy="160" r="5" fill="#ec4899" opacity="0.4" />
              <circle cx="100" cy="130" r="15" fill="#ec4899" opacity="0.1" />
              <path
                d="M 10 110 L 25 115"
                stroke="#ec4899"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 150 60 L 165 65"
                stroke="#ec4899"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {" "}
        {services.map(({ icon, title, description }, idx) => (
          <div
            key={idx}
            data-aos="fade-left"
            className="bg-white rounded-lg p-6 "
          >
            {" "}
            <div className="mb-4">{icon}</div>{" "}
            <h3 className="font-bold text-xl text-gray-900 mb-2">{title}</h3>{" "}
            <p className="text-gray-600 text-xl">{description}</p>{" "}
            <a
              href="#"
              className="mt-3 inline-block text-red-500 text-xs font-medium underline hover:text-pink-600"
            >
              {" "}
              Read More{" "}
            </a>{" "}
          </div>
        ))}{" "}
      </div>
    </section>
  );
}
