// File: MapSection.jsx
const MapSection = () => {
  return (
    <section
      className="w-full bg-white py-0" // Remove top padding on the section to avoid white space
      data-aos="fade-right"
      data-aos-duration="800"
    >
      {/* Heading */}
      <div className="w-full text-center py-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
          Find Us on the Map
        </h2>
      </div>

      {/* Full-Screen Map */}
      <div className="w-full h-[400px] sm:h-[600px] lg:h-[800px]">
        {" "}
        {/* Increased map height for larger screens */}
        <iframe
          title="Delaine Technologies Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.6507414372024!2d77.123456!3d28.654321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04f1abcd123%3A0x1234abcd5678ef90!2sDelaine%20Technologies!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

     
    </section>
  );
};

export default MapSection;
