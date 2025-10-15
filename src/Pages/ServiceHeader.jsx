import JobStepsSection from "./JobStepsSection";
import MissionStorySection from "./MissionStorySection";
import RelatedServices from "./RelatedServices";
import ServiceSection from "./ServiceSection";

// File: BannerSection.jsx
const ServiceHeader = () => {
    return (
      <div>
        <section className="w-full bg-[#e61c52] ">
          <div className="container mx-auto text-center text-white">
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl font-bold py-6">
              Our<span className=""> Services</span>
            </h1>
          </div>
            </section>
            <MissionStorySection/>
            <JobStepsSection/>
            <ServiceSection />
            <RelatedServices />
      </div>
    );
};

export default ServiceHeader;
