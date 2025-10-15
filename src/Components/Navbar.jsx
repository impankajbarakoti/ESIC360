import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Logoo from "../assets/Logoo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-[#fff9fb] sticky top-0 z-50 w-full shadow-sm">
      {/* Main Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <a href="/" className="flex items-center space-x-2">
          <img
            src={Logoo}
            alt="Logo"
            className="h-10 sm:h-12 w-auto object-contain"
          />
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <ul className="hidden md:flex space-x-8 text-base font-medium text-gray-800">
          <li className="hover:text-[#e61c52] transition">
            <a href="/">Home</a>
          </li>
          <li className="hover:text-[#e61c52] transition">
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/service" onClick={() => setIsOpen(false)}>
              Services
            </a>
          </li>
          <li className="hover:text-[#e61c52] transition">
            <a href="/contact">Contact</a>
          </li>
          <li className="hover:text-[#e61c52] transition">
            <a href="/blogs">Blog</a>
          </li>
        </ul>

        {/* Right: Button (Desktop) */}
        <div className="hidden md:flex items-center">
          <button className="bg-[#e61c52] text-white px-5 py-2 rounded-md font-semibold hover:bg-[#c91846] transition">
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="text-black focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden bg-white shadow-md overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col space-y-4 px-6 text-gray-800 text-base font-medium">
          <li>
            <a href="/" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="/about" onClick={() => setIsOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="/service" onClick={() => setIsOpen(false)}>
              Services
            </a>
          </li>
          <li>
            <a href="/contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </li>
          <li>
            <a href="/blogs" onClick={() => setIsOpen(false)}>
              Blog
            </a>
          </li>

          <li>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#e61c52] text-white py-2 rounded-md hover:bg-[#c91846] transition"
            >
              Get a Quote
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
