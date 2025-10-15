import React from "react";
import {
  FaUser,
  FaComment,
  FaCalendarAlt,
} from "react-icons/fa";

const blogs = [
  {
    title: "Get The Most Out Of The Creativity",
    date: "January 10, 2024",
    comments: 0,
    image: "https://images.pexels.com/photos/9951392/pexels-photo-9951392.jpeg",
    desc: "Aliquam metus nibh consectetur mattis nascetur quisque lobortis aliquet diam. Egestas dapibus nibh eleifend nascetur diam sociosqu.",
  },
  {
    title: "SEO: Which Digital Advertising Strategy Is Right For You?",
    date: "January 10, 2024",
    comments: 0,
    image: "https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg",
    desc: "Egestas dapibus nibh eleifend nascetur diam sociosqu. Hendrerit interdum tortor augue malesuada.",
  },
  {
    title: "Influencer Marketing Trends 2023",
    date: "January 9, 2024",
    comments: 3,
    image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg",
    desc: "Know what’s new in influencer marketing. Here’s what brands need to know to stay ahead in 2024.",
  },
  {
    title: "Social Media Marketing Strategies For Small Business",
    date: "January 9, 2024",
    comments: 2,
    image: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg",
    desc: "Effective social media strategies can grow your small business. Here’s how to start today.",
  },
];

const tags = [
  "Agency",
  "Business",
  "Digital",
  "Digital Agency",
  "Marketing",
  "Product",
  "Startup",
  "Technology",
  "Trendy",
];

const BlogPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8" >
      {/* LEFT: Blog Cards */}
      <div className="md:col-span-2 flex flex-col items-center space-y-10">
        {blogs.map((blog, i) => (
          <div
            key={i}
            className="bg-white overflow-hidden rounded-lg  shadow p-4 max-w-[770px] w-full h-[700px] flex flex-col"
          >
            <div className="mb-5">
              {" "}
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-[400px] object-cover rounded-2xl transition-transform duration-500 ease-in-out transform hover:scale-110 hover:-rotate-1"
              />
            </div>

            <div className="flex items-center text-sm mb-3 text-gray-500 mt-6 space-x-4">
              <span className="flex items-center gap-1">
                <FaUser className="text-blue-600" />
                Chicky
              </span>
              <span className="flex items-center gap-1">
                <FaComment className="text-blue-600" />
                Comments ({blog.comments})
              </span>
              <span className="flex items-center gap-1">
                <FaCalendarAlt className="text-blue-600" />
                {blog.date}
              </span>
            </div>
            <h2 className="  text-2xl md:text-3xl font-extrabold mb-3">
              {blog.title}
            </h2>
            <p className="text-gray-600 md:text-xl font-semibold ">
              {blog.desc}
            </p>
            <div className="mt-auto">
              <button className="mt-2 px-6 py-4 bg-gray-500 text-white text-sm font-semibold rounded-full hover:from-purple-600 hover:bg-purple-700 hover:text-white transition-all ">
                READ MORE →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT: Sidebar */}
      <div className="space-y-6">
        {/* Search */}
        <div className="">
          <h3 className="text-2xl font-extrabold mb-2">Search</h3>
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-3 py-5 border rounded-full focus:outline-none focus:ring focus:border-purple-400"
          />
        </div>

        {/* Categories */}
        <div className="">
          <h3 className="text-2xl font-extrabold mb-2">Categories</h3>
          <div className="relative overflow-hidden rounded-full group p-6">
            {/* Animated background layer */}
            <span className="absolute inset-0 bg-purple-500 transform scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300 ease-in-out rounded-full z-0" />

            {/* Content layer */}
            <div className="flex items-center justify-between relative z-10">
              <span className="text-black group-hover:text-white transition-colors duration-300">
                Web Development
              </span>
              <span className="bg-gray-50 group-hover:bg-purple-600 group-hover:text-white text-black text-xs px-5 py-5 rounded-full transition-all duration-300 ease-in-out">
                01
              </span>
            </div>
          </div>
        </div>

        {/* Recent Posts */}
        <div className="bg-white p-4 rounded shadow ">
          <h3 className="text-lg font-extrabold mb-4">Recent Posts</h3>
          {blogs.slice(0, 3).map((post, i) => (
            <div key={i} className="flex h-32 mb-4">
              <img
                src={post.image}
                alt={post.title}
                className="w-26 h-26 object-cover rounded mr-3"
              />
              <div>
                <p className="text-xs text-gray-500">{post.date}</p>
                <p className="text-1xl font-semibold line-clamp-4 hover:text-purple-500">{post.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="px-4 py-3 bg-gray-100 text-sm rounded hover:bg-purple-400 cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
