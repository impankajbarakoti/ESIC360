// src/components/ContactForm.jsx
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactForm = () => {
  return (
    <section
      className="flex flex-col md:flex-row items-stretch p-6 sm:p-10 bg-white gap-6 md:gap-10"
      data-aos="fade-up"
      data-aos-duration="600"
    >
      {/* Left Section: Contact Details */}
      <div className="flex-1 p-6 sm:p-8 bg-[#e61c52] text-white rounded-lg flex flex-col justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Let's Connect!
          </h2>
          <p className="text-justify text-sm sm:text-base mt-6">
            If you have any questions, please feel free to contact us. <br />
            We will be happy to answer your queries.
          </p>
        </div>

        <div className="mt-8 space-y-3 text-sm sm:text-base">
          <p className="flex items-center">
            <FaPhoneAlt className="mr-2" /> +91 9996574599
          </p>
          <p className="flex items-center">
            <FaEnvelope className="mr-2" /> sales@delaine.tech
          </p>
          <p className="flex items-center">
            <FaMapMarkerAlt className="mr-2" /> DSS 113, Sector 15A, Hisar,
            Haryana
          </p>
        </div>
      </div>

      {/* Right Section: Form */}
      <div className="flex-1 p-6 sm:p-8 bg-gray-50 rounded-lg flex flex-col justify-between">
        <form className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium">
              Name *
            </label>
            <input
              type="text"
              id="name"
              className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e61c52]"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium">
              Email *
            </label>
            <input
              type="email"
              id="email"
              className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e61c52]"
              required
            />
          </div>

          {/* Contact Number */}
          <div>
            <label
              htmlFor="contact"
              className="block text-gray-700 font-medium"
            >
              Contact Number *
            </label>
            <div className="flex mt-2">
              <select className="p-3 border border-gray-300 rounded-l-md bg-white focus:outline-none focus:ring-2 focus:ring-[#e61c52]">
                <option value="+1">+1</option>
                <option value="+91">+91</option>
              </select>
              <input
                type="text"
                id="contact"
                className="w-full p-3 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-[#e61c52]"
                required
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-gray-700 font-medium"
            >
              Your Message *
            </label>
            <textarea
              id="message"
              rows="4"
              className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e61c52]"
              placeholder="Please describe your requirements"
              required
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#e61c52] text-white py-3 rounded-md font-medium hover:bg-[#c91446] transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
