import { useState, useEffect, useRef } from "react";

const images = [
  "https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/h3-img-1.webp",
  "https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/h3-img-2.webp",
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  // Clear and reset the timer
  function resetTimeout() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }

  // Automatically switch images every 5 seconds
  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setCurrent((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => {
      resetTimeout();
    };
  }, [current]);

  // Set the inline styles for the background animation
  const getBackgroundStyle = () => ({
    backgroundImage: `url(${images[current]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    animation: "backgroundAnimation 5s ease-in-out infinite", // Apply the animation to move the image
  });

  return (
    <div
      className="relative w-full h-screen flex items-center justify-center"
      style={getBackgroundStyle()}
    >
      {/* Content Overlay */}
      <div className="relative z-10 max-w-6xl px-6 py-20 text-white">
        <p className="bg-black text-white inline-block px-2 py-1 text-sm rounded-sm mb-2">
          Marketing Consultings
        </p>
        <h1 className="text-5xl font-extrabold mb-4">
          <span className="bg-green-400 px-4">Innovative</span>{" "}
          <span className="bg-white px-6">Solutions</span>
        </h1>
        <button
          onClick={() =>
            setCurrent(current === images.length - 1 ? 0 : current + 1)
          }
          className="bg-green-400 px-6 py-3 font-semibold rounded shadow hover:bg-green-500 transition"
        >
          Get Started
        </button>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={() =>
          setCurrent(current === 0 ? images.length - 1 : current - 1)
        }
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white rounded-full shadow p-4 text-xl"
        aria-label="Previous Slide"
      >
        ←
      </button>
      <button
        onClick={() =>
          setCurrent(current === images.length - 1 ? 0 : current + 1)
        }
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-white rounded-full shadow p-4 text-xl"
        aria-label="Next Slide"
      >
        →
      </button>
    </div>
  );
};

export default HeroSection;
