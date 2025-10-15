// File: BannerSection.jsx
import BlogDetails from "./BlogDetails";
const BlogDetailHeader = () => {
  return (
    <section className="w-full bg-[#e61c52] ">
      <div className="container mx-auto text-center text-white">
        {/* Title */}
        <h1 className="text-4xl  sm:text-5xl font-bold py-6">
          Blog Details
        </h1>
          </div>
          <BlogDetails/>
    </section>
  );
};

export default BlogDetailHeader;
