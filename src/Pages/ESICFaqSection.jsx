import React, { useState } from "react";

const faqData = [
  {
    question: "What is ESIC and why is it mandatory for my company?",
    answer:
      "The Employees' State Insurance Corporation (ESIC) is a social security and health insurance scheme for Indian workers. It is mandatory for all factories and establishments employing 10 or more persons (or 20 or more in some states) whose employees earn wages up to ₹21,000 per month.",
  },
  {
    question: "What are the contribution rates for ESIC?",
    answer:
      "As of the current regulation, the total contribution is 3.25% of the wages (0.75% paid by the employee and 3.25% paid by the employer). These rates are subject to change by the government, and we ensure your compliance is always up-to-date.",
  },
  {
    question: "What benefits do employees get under the ESIC scheme?",
    answer:
      "Employees receive comprehensive benefits, including medical care (for themselves and their family), sickness benefit, maternity benefit, disablement benefit, and dependent benefit in case of death due to employment injury.",
  },
  {
    question: "How does your company manage our ESIC compliance?",
    answer:
      "We handle the entire process: registration, monthly challan generation, timely payment submissions, documentation, maintaining records, filing half-yearly returns, and representing your company in case of any ESIC inspections or queries.",
  },
  {
    question: "What documents are required for ESIC registration?",
    answer:
      "Common required documents include Certificate of Registration (under Factories Act or Shops & Establishments Act), Memorandum and Articles of Association, list of directors/partners, pan card, employee details, and bank statements.",
  },
];

const ESICFaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16" data-aos="fade-right">
          <p className="text-sm font-semibold tracking-widest text-[#e61c52] uppercase mb-2">
            • FAQS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Common Questions on{" "}
            <span className="text-[#e61c52] ">ESIC360 Compliance</span>
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-100 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
              data-aos="fade-right"
              data-aos-delay={index * 100} // optional: staggered animation
            >
              {/* Question Bar */}
              <button
                className={`flex justify-between items-center w-full p-6 text-left transition-colors duration-300 ${
                  openIndex === index
                    ? "bg-purple-50 text-[#e61c52]"
                    : "bg-white text-gray-900"
                }`}
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-lg font-semibold">{faq.question}</span>
                <svg
                  className={`w-5 h-5 ml-4 transition-transform duration-300 ${
                    openIndex === index
                      ? "transform rotate-180 text-purple-600"
                      : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>

              {/* Answer */}
              <div
                id={`faq-answer-${index}`}
                className={`grid transition-all duration-500 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="p-6 pt-0 text-gray-600 border-t border-purple-100 bg-gray-50">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ESICFaqSection;
