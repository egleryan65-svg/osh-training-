"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const OurMission = () => {
  const [activeTab, setActiveTab] = useState("vision");
  const contentRef = useRef(null);

  const tabContent = {
    vision:
      "Delivering industry-recognized qualifications aimed at boosting workplace safety and health standards, ensuring professionals are prepared for real-world challenges.",
    verification:
      "Assisting organizations by verifying the credentials of individuals, confirming they have met rigorous safety training requirements for peace of mind and compliance.",
    "training excellence":
      "Providing high-quality training programs led by experienced instructors, designed to equip learners with the skills and knowledge needed for safe work environments.",
    "Global Reach":
      "Our qualifications are recognized worldwide, making it easier for professionals to find opportunities and organizations to meet international safety standards.",
  };

  // Animate on tab change
  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }
      );
    }
  }, [activeTab]);

  return (
    <div className="max-w-[1200px] mx-auto mb-[40px] bg-[#2275AB29] md:p-[50px] p-[20px] rounded-md">
      <div>
        <h3 className=" uppercase text-[#2275AB] my-[40px] md:text-[38px] text-[28px] font-semibold text-center mb-8">
          Our Mission
        </h3>
      </div>

      {/* Tabs */}
      <div className="flex flex-col md:flex-row md:border-b-2 md:border-[#CDD9E0] pb-[1px] mx-0 w-full md:mx-auto md:w-fit justify-center gap-2 md:gap-10 mb-6">
        {["vision", "verification", "training excellence", "Global Reach"].map(
          (tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-nunito md:pb-[12px] capitalize text-[16px] font-semibold md:text-[18px] ${
                activeTab === tab
                  ? "md:text-[#2275AB] md:border-b-2 md:border-[#2275AB]  text-[#262626] border-b-2 border-[#CDD9E0]"
                  : " text-[#262626] border-b-2 md:border-none border-[#CDD9E0]"
              }`}
            >
              <span className={` ${
                activeTab === tab
                  ? "text-[#2275AB] md:border-none border-b-2 border-[#2275AB]"
                  : ""
              }`}>{tab}</span>
            </button>
          )
        )}
      </div>

      {/* Tab Content */}
      <div
        ref={contentRef}
        className="text-center font-nunito text-gray-700 text-[14px] md:text-lg  max-w-[820px] mx-auto"
      >
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default OurMission;
