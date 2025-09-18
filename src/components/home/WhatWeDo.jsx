"use client";
import React from "react";
import { FaGraduationCap, FaCalendarCheck, FaUsers } from "react-icons/fa";
import useGsapAnimation from "@/hooks/useGsapAnimation";

const WhatWeDo = () => {
  const card1Ref = useGsapAnimation({
    direction: "bottom",
    delay: 0.5,
    duration: 1,
  });

  const card2Ref = useGsapAnimation({
    direction: "bottom",
    delay: 0.8,
    duration: 1,
  });

  const card3Ref = useGsapAnimation({
    direction: "bottom",
    delay: 1.1,
    duration: 1,
  });

  return (
    <div className="max-w-[1200px] mx-auto mb-[40px]">
      <div>
        <h3 className=" uppercase text-[#2275AB] my-[40px] text-[28px] md:text-[38px] font-semibold text-center">
          What we Do
        </h3>
      </div>
      <div className="flex md:flex-row flex-col justify-center items-center px-2 md:px-5">
        {/* card1 */}
        <div ref={card1Ref} className="w-[90%] md:w-[33%] md:hover:scale-110 transition-all">
          <div className="bg-[#2275AB29] md:p-1 p-3 rounded-xl  mx-auto m-3 md:m-3  h-full flex flex-col">
            <div className="flex flex-col items-center text-center mx-2 my-4">
              <FaGraduationCap size={50} className="text-[#2275AB]" />
              <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                Qualifications
              </h4>
              <p className="text-[18px]">
                We offer various qualifications designed to educate individuals
                in both public and private sectors, emphasizing workplace
                safety, health awareness, and reducing risks to protect workers
                more effectively.
              </p>
            </div>
          </div>
        </div>
        {/* card2 */}
        <div ref={card2Ref} className="w-[90%] md:w-[33%] md:hover:scale-110  transition-all">
        <div className="bg-[#2275AB29]  md:p-1 p-3 rounded-xl mx-auto m-3 md:m-3  h-full flex flex-col">
          <div className="flex flex-col items-center text-center mx-2 my-4">
            <FaCalendarCheck size={50} className="text-[#2275AB]" />
            <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
              Verification
            </h4>
            <p className="text-[18px]">
              Our organization regularly gets requests from employers,
              recruiters, and educational institutions to verify if someone has
              earned a recognized OHS qualification, ensuring credibility.
            </p>
          </div>
        </div>
        </div>
        {/* card3 */}
        <div ref={card3Ref} className="w-[90%] md:w-[33%] md:hover:scale-110 transition-all">
        <div className="bg-[#2275AB29] md:p-1 p-3 rounded-xl mx-auto m-3 md:m-3  h-full flex flex-col">
          <div className="flex flex-col items-center text-center mx-2 my-4">
            <FaUsers size={50} className="text-[#2275AB]" />
            <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
              Become an ATP
            </h4>
            <p className="text-[18px]">
              Globally recognized since 2023, we are progressive awarding body
              offering qualifications exclusively through certified partners,
              ensuring consistent education quality.
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
