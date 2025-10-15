import React from "react";

// Replace with actual team data
const teamData = [
  {
    name: "Ryan Carte",
    title: "HR Director",
    imageUrl:
      "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/team-1.jpg",
  },
  {
    name: "James Mitchell",
    title: "Talent Manager",
    imageUrl:
      "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/team-2.jpg",
  },
  {
    name: "Ethan Brooks",
    title: "Payroll Specialist",
    imageUrl:
      "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/team-3.jpg",
  },
  {
    name: "Daniel Foster",
    title: "Compliance Officer",
    imageUrl:
      "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/team-4.jpg",
  },
];

// Team Member Card Component
const TeamCard = ({ name, title, imageUrl }) => (
  <div className="flex flex-col items-center text-center" data-aos="fade-left">
    <div className="w-full aspect-h-3 aspect-w-3 overflow-hidden rounded-xl mb-4 shadow-lg">
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover transform transition duration-500 hover:scale-105"
      />
    </div>
    <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
    <p className="text-sm text-gray-500">{title}</p>
  </div>
);

const TeamSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header and Button Row */}
        <div
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 md:mb-16"
          data-aos="fade-left"
        >
          <div className="mb-6 md:mb-0">
            <p className="text-sm font-semibold tracking-widest text-[#e61c52] uppercase mb-1">
              • OUR TEAM
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Meet our expert team driving <br className="hidden sm:inline" />
              <span className="text-[#e61c52]"> HR excellence</span>
            </h2>
          </div>

          {/* Button */}
          <button className="px-6 py-3 bg-[#e61c52] text-white font-medium rounded-lg shadow-lg transition duration-300 flex items-center space-x-2 w-full md:w-auto justify-center md:justify-start">
            <span>All Member</span>
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              ></path>
            </svg>
          </button>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10">
          {teamData.map((member, index) => (
            <TeamCard
              key={index}
              name={member.name}
              title={member.title}
              imageUrl={member.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
