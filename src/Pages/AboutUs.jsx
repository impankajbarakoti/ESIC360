import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // AOS styles

const imgMainUrl =
  "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/about-img-2.jpg";
const imgTeamTopUrl =
  "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/about-img-3.jpg";
const imgTeamBottomUrl =
  "https://demo.awaikenthemes.com/hirable/wp-content/uploads/2025/04/about-img-1.jpg";

const AboutUs = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      easing: "ease-in-out",
      once: true, // Trigger animation only once
    });
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ===== LEFT: IMAGES ===== */}
          <div className="relative flex justify-center lg:justify-start" data-aos="fade-up">
            {/* Main Image */}
            <div className="relative z-20 w-full max-w-md sm:max-w-lg">
              <img
                src={imgMainUrl}
                alt="Professional woman"
                className="w-full h-auto rounded-xl shadow-2xl object-cover"
                data-aos="fade-up"
              />

              {/* Bottom Image */}
              <div className="absolute -bottom-10 -left-3 sm:-bottom-14 sm:-left-6 w-32 sm:w-44 z-30" data-aos="fade-up">
                <img
                  src={imgTeamBottomUrl}
                  alt="Team at work"
                  className="w-full h-auto rounded-xl shadow-lg border-4 border-white mb-3"
                />
              </div>

              {/* Top Left Image */}
              <div className="absolute top-8 -left-3 sm:-left-6 w-28 sm:w-36 lg:w-44 z-10" data-aos="fade-up">
                <img
                  src={imgTeamTopUrl}
                  alt="Team meeting"
                  className="w-full h-auto object-cover rounded-xl shadow-lg border-4 border-white"
                />
              </div>

              {/* Experience Box */}
              <div
                className="absolute -bottom-16 sm:-bottom-20 -right-0 sm:-right-8 bg-[#e4ffe4] text-center py-2 sm:py-3 px-3 sm:px-5 rounded-lg shadow-md w-24 sm:w-36"
                data-aos="fade-up"
              >
                <p className="text-2xl sm:text-3xl font-bold text-gray-800">25</p>
                <p className="text-xs sm:text-sm text-gray-600">Years of Experience</p>
              </div>
            </div>
          </div>

          {/* ===== RIGHT: CONTENT ===== */}
          <div className="lg:pl-10 pt-6 sm:pt-10 lg:pt-0" data-aos="fade-up">
            <p className="text-sm font-semibold tracking-widest text-[#e61c52] uppercase mb-2">
              • About Us
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Empowering careers, enriching{" "}
              <span className="text-[#e61c52]">lives together</span>
            </h2>
            <p className="text-gray-600 mb-8 text-base sm:text-lg">
              We connect talent with opportunity, fostering growth, success, and
              a brighter future for individuals and businesses alike.
            </p>

            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex items-start space-x-4" data-aos="fade-up">
                <div className="text-pink-600 p-2 sm:p-3 rounded-full bg-purple-50 shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 8V4m0 0h4M4 4l5 5m11-5v4m0 0h-4m4 0l-5-5M4 20h4m-4 0v-4m0 4l5-5m11 5v-4m0 4h-4m4 0l-5-5"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
                    Connecting talent with opportunity
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    We bridge the gap between skilled professionals and the
                    right opportunities for career growth.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start space-x-4" data-aos="fade-up">
                <div className="text-pink-600 p-2 sm:p-3 rounded-full bg-purple-50 shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
                    Your partner in workforce success
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Partnering with businesses and talent to ensure success and
                    long-term collaboration.
                  </p>
                </div>
              </div>
            </div>

            <button className="mt-8 px-6 py-3 bg-[#e61c52] text-white font-medium rounded-lg shadow-md hover:bg-[#e22759] transition duration-300 flex items-center space-x-2" data-aos="fade-up">
              <span>Contact Us</span>
              <svg
                className="w-5 h-5"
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
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
