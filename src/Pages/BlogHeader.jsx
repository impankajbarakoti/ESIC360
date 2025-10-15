import Blogs from "./Blogs";

// File: BannerSection.jsx
const BlogHeader = () => {
  return (
    <section className="w-full bg-[#e61c52] ">
      <div className="container mx-auto text-center text-white">
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold py-6">
          Our <span className="">Blogs</span>
        </h1>
          </div>
          <Blogs/>
    </section>
  );
};

export default BlogHeader;
