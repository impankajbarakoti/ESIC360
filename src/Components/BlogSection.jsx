import React from "react";

const blogs = [
  {
    title: "Get The Most Out Og The Creativity",
    date: "January 10, 2024",
    image:
      "https://themexriver.com/wp/choicy-wp/wp-content/uploads/2023/12/b1-img-1.webp",
    author: "CHOICY",
  },
  {
    title: "Better Ship Faster Avoid Unauthorized",
    date: "January 10, 2024",
    image:
      "https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/b1-img-2.webp",
    author: "CHOICY",
  },
  {
    title: "Faster Avoid Better Unauthorized Ship",
    date: "January 10, 2024",
    image:
      "https://themexriver.com/wp/choicy-wp/wp-content/uploads/2024/01/b1-img-3-1.webp",
    author: "CHOICY",
  },
];

const BlogSection = () => {
  return (
    <section
      className="py-16 bg-gradient-to-br from-[#f9f4ff] to-[#eef3ff] text-center"
      data-aos="fade-left"
      data-aos-duration="600"
    >
      <h2 className="text-4xl font-bold mb-12">The Latest News & Blog</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {blogs.map((blog, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 text-left"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <span className="inline-block mb-2 text-sm font-semibold text-white bg-purple-600 px-3 py-1 rounded-full">
                {blog.date}
              </span>
              <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
              <p className="text-gray-600 mb-4">
                Every pleasure is to be welcomed and every pain avoided. certain
                circumstance
              </p>
              <div className="flex items-center gap-2 text-sm font-medium">
                <img
                  src="https://secure.gravatar.com/avatar/71a77267f30008ab3eef4b020e1b29155945405731d0f1e44dbc349e0ac7723e?s=50&d=mm&r=g"
                  alt={blog.author}
                  className="w-6 h-6 rounded-full"
                />
                <span>BY {blog.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
