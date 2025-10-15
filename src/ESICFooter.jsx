import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Logoo from "./assets/Logoo.png";

const ESICFooter = () => {
  return (
    <footer className="bg-[#000000] text-white px-6 py-12 text-sm">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Left: Logo & Description */}
          <div className="space-y-4">
            <a href="/">
              {" "}
              <img
                src={Logoo}
                alt="ESIC360 Logo"
                className="w-32 bg-white/90"
              />
            </a>
            <p className="text-[#d1cfcf]">
              Empowering India’s workforce with comprehensive social security
              and health benefits — committed to your well-being and prosperity.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-[#5e3e1c] p-2 rounded-full hover:bg-yellow-500 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="bg-[#5e3e1c] p-2 rounded-full hover:bg-yellow-500 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="bg-[#5e3e1c] p-2 rounded-full hover:bg-yellow-500 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="bg-[#5e3e1c] p-2 rounded-full hover:bg-yellow-500 transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Middle: Company Links */}
          <div>
            <h4 className="font-bold mb-3">Company</h4>
            <ul className="space-y-2 text-[#d1cfcf]">
              <li>
                <a href="#" className="hover:text-white transition">
                  About ESIC
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  ESIC Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  ESIC Blogs
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Newsletter */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Stay Connected</h3>
            <p className="text-[#d1cfcf]">
              Subscribe to our newsletter for the latest ESIC updates.
            </p>
            <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-md bg-transparent border border-[#a68b6f] placeholder:text-[#bfa891] text-white focus:outline-none w-full sm:w-auto"
              />
              <button className="bg-white text-[#3B240B] font-semibold px-4 py-2 rounded-md hover:bg-yellow-400 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-[#a68b6f]" />

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center text-[#d1cfcf] gap-4">
          <div className="flex items-center space-x-2">
            <FaMapMarkerAlt />
            <span>SCO-1, Urban Estate II, Road, Delhi, Hisar</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaPhoneAlt />
            <span>+91 70159 63201</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaEnvelope />
            <span>info@esic360.in</span>
          </div>
        </div>

        <hr className="border-[#a68b6f]" />

        {/* Bottom Bar */}
        <div className="text-xs text-[#b9b9b9] flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center gap-2">
          <p>© {new Date().getFullYear()} ESIC360. All rights reserved.</p>
          <div className="space-x-4">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ESICFooter;
