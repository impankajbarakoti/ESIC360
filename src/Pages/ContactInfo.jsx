// File: ContactSection.jsx
import { FaLifeRing } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { GoArrowUpRight } from "react-icons/go";

const ContactInfo = () => {
  return (
    <section
      className="w-full bg-white py-12 px-6 sm:px-10 md:px-16"
      data-aos="fade-left"
      data-aos-duration="600"
    >
      {/* Main Wrapper */}
      <div className="max-w-6xl mx-auto bg-gray-50 rounded-2xl p-8 sm:p-10 md:p-12 shadow-sm">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-8">
          Get in Touch With Us
        </h2>

        {/* Content Container */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-10 sm:gap-6">
          {/* Help & Support */}
          <div className="flex flex-col items-start sm:w-1/3">
            <FaLifeRing className="text-[50px] bg-[#e3edfc] p-2 rounded-lg mb-4 text-[#5b8ae4]" />
            <h3 className="text-2xl font-semibold mb-2">Help & Support</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Email{" "}
              <a
                href="mailto:sales@delaine.tech"
                className="text-[#e61c52] font-medium hover:underline"
              >
                sales@delaine.tech
              </a>{" "}
              for help with any product or service, or refer to our FAQs.
            </p>
          </div>

          {/* Call Us */}
          <div className="flex flex-col items-start sm:w-1/3">
            <FiPhone className="text-[50px] bg-[#fff2ed] p-2 rounded-lg mb-4 text-[#f47867]" />
            <h3 className="text-2xl font-semibold mb-2">Call Us</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Call us to speak with a member of our team:{" "}
              <a
                href="tel:+919996574599"
                className="text-[#e61c52] font-medium hover:underline ml-1"
              >
                +91 9996574599
              </a>
            </p>
          </div>

          {/* HR */}
          <div className="flex flex-col items-start sm:w-1/3">
            <GoArrowUpRight className="text-[50px] bg-[#eafdea] p-2 rounded-lg mb-4 text-[#44b86d]" />
            <h3 className="text-2xl font-semibold mb-2">HR</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              For any HR-related queries, contact{" "}
              <a
                href="mailto:hr@delaine.tech"
                className="text-[#e61c52] font-medium hover:underline"
              >
                hr@delaine.tech
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
