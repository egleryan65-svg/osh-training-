"use client";

import useGsapAnimation from "@/hooks/useGsapAnimation";
import Image from "next/image";
import React from "react";

const Qualifications = () => {
  const card1Ref = useGsapAnimation({
    direction: "bottom",
    delay: 0.5,
    duration: 1,
  });

  const card2Ref = useGsapAnimation({
    direction: "bottom",
    delay: 0.7,
    duration: 1,
  });

  const card3Ref = useGsapAnimation({
    direction: "bottom",
    delay: 0.9,
    duration: 1,
  });

  const card4Ref = useGsapAnimation({
    direction: "bottom",
    delay: 1.1,
    duration: 1,
  });

  const card5Ref = useGsapAnimation({
    direction: "bottom",
    delay: 1.3,
    duration: 1,
  });

  const card6Ref = useGsapAnimation({
    direction: "bottom",
    delay: 1.5,
    duration: 1,
  });

  return (
    <div className="max-w-[1200px] mx-auto mb-[40px]">
      <div>
        <h3 className=" uppercase text-[#2275AB] my-[40px] text-[28px] md:text-[38px] font-semibold text-center">
          Qualifications
        </h3>
      </div>
      <div className="flex justify-center md:flex-row flex-col   ">
        {/* card1 */}
        <div
          ref={card1Ref}
          className="md:w-[33.33%] w-[80%] md:hover:scale-110 transition-all  mx-auto md:mx-3 my-3 relative"
        >
          <div className="absolute inset-0 bg-black/30 z-0 rounded-tl-[50px]"></div>
          <div className="flex flex-col items-center text-center">
            <Image
              className="!w-full !h-full"
              src="/qualificationCh1.webp"
              layout="responsive"
              width={100}
              height={100}
              alt="hero"
            />
          </div>
          <div className="absolute bottom-5 text-white left-[8%]">
            <p className=" text-[14px] tracking-[1px] font-semibold uppercase font-sans">
              10 Hours General Industry Standards
            </p>
          </div>
        </div>
        {/* card2 */}
        <div
          ref={card2Ref}
          className="md:w-[33.33%] w-[80%] md:hover:scale-110 transition-all  mx-auto md:mx-3 my-3 relative"
        >
          <div className="absolute inset-0 bg-black/30 z-0"></div>
          <div className="flex flex-col items-center text-center">
            <Image
              className="!w-full !h-full"
              src="/qualification2.webp"
              layout="responsive"
              width={100}
              height={100}
              alt="hero"
            />
          </div>
          <div className="absolute bottom-5 text-white left-[8%]">
            <p className=" text-[14px] tracking-[1px] font-semibold uppercase font-sans">
              30 Hours General Industry Standards
            </p>
          </div>
        </div>
        {/* card3 */}
        <div
          ref={card3Ref}
          className="md:w-[33.33%] w-[80%] md:hover:scale-110 transition-all  mx-auto md:mx-3 my-3 relative"
        >
          <div className="absolute inset-0 bg-black/30 z-0 rounded-tr-[50px]"></div>
          <div className="flex flex-col items-center text-center">
            <Image
              className="!w-full !h-full"
              src="/qualification3.webp"
              layout="responsive"
              width={100}
              height={100}
              alt="hero"
            />
          </div>
          <div className="absolute bottom-5 text-white left-[15%]">
            <p className=" text-[14px] tracking-[1px] font-semibold uppercase font-sans">
              48 Hours OSH Manager
            </p>
          </div>
        </div>
      </div>
      <div  className="flex justify-center md:flex-row flex-col ">
        {/* card4 */}
        <div ref={card4Ref} className="md:w-[33.33%] w-[80%] md:hover:scale-110 transition-all mx-auto md:mx-3 my-3 relative">
          <div className="absolute inset-0 bg-black/30 z-0 rounded-bl-[50px]"></div>
          <div className="flex flex-col items-center text-center">
            <Image
              className="!w-full !h-full"
              src="/qualification4.webp"
              layout="responsive"
              width={100}
              height={100}
              alt="hero"
            />
          </div>
          <div className="absolute bottom-5 text-white left-[8%]">
            <p className=" text-[14px] tracking-[1px] font-semibold uppercase font-sans">
              56 Hours OSH Train the Trainer
            </p>
          </div>
        </div>
        {/* card5 */}
        <div
          ref={card5Ref}
          className="md:w-[33.33%] w-[80%] md:hover:scale-110 transition-all  mx-auto md:mx-3 my-3 relative"
        >
          <div className="absolute inset-0 bg-black/30 z-0"></div>
          <div className="flex flex-col items-center text-center">
            <Image
              className="!w-full !h-full"
              src="/qualificationCh5.webp"
              layout="responsive"
              width={100}
              height={100}
              alt="hero"
            />
          </div>
          <div className="absolute bottom-5 text-white left-[8%]">
            <p className=" text-[14px] tracking-[1px] font-semibold uppercase font-sans">
              132 Hours OSH Professional
            </p>
          </div>
        </div>
        {/* card6 */}
        <div
          ref={card6Ref}
          className="md:w-[33.33%] w-[80%] md:hover:scale-110 transition-all mx-auto md:mx-3 my-3 relative"
        >
          <div className="absolute inset-0 bg-black/30 z-0 rounded-br-[50px]"></div>
          <div className="flex flex-col items-center text-center">
            <Image
              className="!w-full !h-full"
              src="/qualificationch6.webp"
              layout="responsive"
              width={100}
              height={100}
              alt="hero"
            />
          </div>
          <div className="absolute bottom-5 text-white left-[8%]">
            <p className=" text-[14px] tracking-[1px] font-semibold uppercase font-sans">
              8 Hours HAZWOPER Refresher Training
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Qualifications;
