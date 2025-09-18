"use client";
import useGsapAnimation from "@/hooks/useGsapAnimation";
import React from "react";
import { FaUser, FaLightbulb, FaCalendarCheck } from "react-icons/fa";

const Hero = () => {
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
    <div>
      <div className="py-[60px] bg-[#0A7FC3] rounded-b-[50px]">
        <h3 className="text-center text-white text-[28px]  md:text-[38px] font-semibold ">
          About Us
        </h3>
      </div>
      <div className="max-w-[1200px] mx-auto my-11">
        <div className="flex md:flex-row flex-col justify-center items-center px-2 md:px-5 gap-5">
          {/* card1 */}
          <div
            ref={card1Ref}
            className="w-[90%] md:w-[33%] md:md:hover:scale-110 transition-all"
          >
            <div className="bg-[#2275AB29] md:p-1 p-3 rounded-xl  mx-auto m-3 md:m-3  h-full flex flex-col ">
              <div className="flex flex-col items-center text-center mx-2 my-4">
                <FaUser size={50} className="text-[#2275AB]" />
                <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                  Who We Are?
                </h4>
                <p className="text-[16px] font-nunito">
                  OSH is a leading provider of workplace safety and health
                  training, dedicated to equipping individuals and organizations
                  with the skills to maintain safe working environments. We aim
                  to foster a culture of safety and compliance across various
                  industries worldwide.
                </p>
              </div>
            </div>
          </div>
          {/* card2 */}
          <div
            ref={card2Ref}
            className="w-[90%] md:w-[33%] md:md:hover:scale-110 transition-all"
          >
            <div className="bg-[#2275AB29] md:p-1 p-3 rounded-xl  mx-auto m-3 md:m-3  h-full flex flex-col ">
              <div className="flex flex-col items-center text-center mx-2 my-4">
                <FaLightbulb size={50} className="text-[#2275AB]" />
                <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                  Vision
                </h4>
                <p className="text-[16px] font-nunito">
                  Our vision is to become a global leader in occupational safety
                  and health education, promoting safer work environments
                  through high-quality training and certifications. We are
                  committed to continually enhancing our programs to meet
                  evolving industry standards.
                </p>
              </div>
            </div>
          </div>
          {/* card3 */}
          <div
            ref={card3Ref}
            className="w-[90%] md:w-[33%] md:md:hover:scale-110 transition-all"
          >
            <div className="bg-[#2275AB29] md:p-1 p-3 rounded-xl  mx-auto m-3 md:m-3  h-full flex flex-col ">
              <div className="flex flex-col items-center text-center mx-2 my-4">
                <FaCalendarCheck size={50} className="text-[#2275AB]" />
                <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                  Why OSH?
                </h4>
                <p className="text-[16px] font-nunito">
                  Choosing OSH means selecting a trusted partner offering
                  comprehensive training, globally recognized certifications,
                  and dedicated support. Our courses are led by experienced
                  professionals, ensuring you receive the highest quality
                  education and guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
