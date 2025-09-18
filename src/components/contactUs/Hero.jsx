import Link from "next/link";
import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Hero = () => {
  return (
    <div>
      <div className="py-[60px] bg-[#0A7FC3] rounded-b-[50px] mb-5">
        <h3 className="text-center text-white text-[28px]  md:text-[38px]  font-semibold ">
          Contact Us
        </h3>
      </div>
      <div className="max-w-[1200px] mx-auto mb-[40px]">
        <div>
          <h3 className=" uppercase text-[#2275AB] my-[40px] text-[28px] md:text-[38px] font-semibold text-center">
            GET IN TOUCH
          </h3>
        </div>
        <div className="flex md:flex-row flex-col justify-center px-2 md:px-5">
          {/* card1 */}
          <div className="bg-[#2275AB29] hover:scale-110 transition-all md:p-1 p-3 rounded-xl w-[90%] md:w-[33%] mx-auto m-3 md:m-3">
            <div className="flex flex-col items-center text-center mx-2 my-4">
              <FaLocationDot size={40} className="text-[#2275AB]" />
              <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                Address
              </h4>
              <p className="text-[18px]">
                SE13 7JA, Ladywell Road London, United Kingdom 
              </p>
            </div>
          </div>
          {/* card2 */}
          <div className="bg-[#2275AB29] hover:scale-110 transition-all md:p-1 p-3 rounded-xl w-[90%] md:w-[33%] mx-auto m-3 md:m-3">
            <div className="flex flex-col items-center text-center mx-2 my-4">
              <FaPhoneAlt size={40} className="text-[#2275AB]" />
              <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                Call Us
              </h4>
              <p className="text-[18px]">
                <Link href="tel:+447476951200">+447476951200</Link>
              </p>
            </div>
          </div>
          {/* card3 */}
          <div className="bg-[#2275AB29] hover:scale-110 transition-all py-6 px-4 rounded-xl w-[90%] md:w-[33%] mx-auto m-3 md:m-3">
            <div className="flex flex-col items-center text-center mx-2 my-4">
              <FaEnvelope size={40} className="text-[#2275AB]" />
              <h4 className="text-[28px] py-2 font-semibold text-[#2275AB]">
                Email Us
              </h4>
              <p className="text-[18px]">
                <Link href="mailto:contact@oshtrainings.uk">
                  contact@oshtrainings.uk
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
