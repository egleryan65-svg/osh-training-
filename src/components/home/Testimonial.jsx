"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    name: "Rebecca Harris",
    message:
      "Great experience from start to finish! The trainers were knowledgeable, and the material was easy to follow. Would definitely take another course here.",
  },
  {
    name: "Daniel Saunders",
    message:
      "A fantastic training experience! OHS Training UK really prioritises both depth and clarity, making safety regulations easier to understand and apply.",
  },
  {
    name: "James Collingwood",
    message:
      "The course was incredibly informative and well-structured. I feel much more confident in workplace safety protocols. Highly recommend OHS Training UK!",
  },
  {
    name: "Rebecca Harris",
    message:
      "Great experience from start to finish! The trainers were knowledgeable, and the material was easy to follow. Would definitely take another course here.",
  },
  {
    name: "Daniel Saunders",
    message:
      "A fantastic training experience! OHS Training UK really prioritises both depth and clarity, making safety regulations easier to understand and apply.",
  },
  {
    name: "James Collingwood",
    message:
      "The course was incredibly informative and well-structured. I feel much more confident in workplace safety protocols. Highly recommend OHS Training UK!",
  },
  {
    name: "Rebecca Harris",
    message:
      "Great experience from start to finish! The trainers were knowledgeable, and the material was easy to follow. Would definitely take another course here.",
  },
  {
    name: "Daniel Saunders",
    message:
      "A fantastic training experience! OHS Training UK really prioritises both depth and clarity, making safety regulations easier to understand and apply.",
  },
  {
    name: "James Collingwood",
    message:
      "The course was incredibly informative and well-structured. I feel much more confident in workplace safety protocols. Highly recommend OHS Training UK!",
  },
];

const Testimonial = () => {
  return (
    <div className="max-w-[1200px] mx-auto mb-[40px] bg-[#2275AB29] px-4 md:px-[50px] py-5 md:py-[40px] rounded-md">
      <div>
        <h3 className=" uppercase text-[#2275AB] my-[40px] text-[38px] font-semibold text-center mb-8">
          Testimonial
        </h3>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={16}
        centeredSlides={true}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className=" !pb-[45px]"
        breakpoints={{
    0: {
      slidesPerView: 1.5,
    },
    768: {
      slidesPerView: 3.5,
    },
  }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white shadow-md rounded-lg">
              <div className="border-b-[1px] border-[#e1e8ed]">
                <div className="flex justify-between p-4">
                  <h5 className=" font-bold font-nunito">{item.name}</h5>
                  <div>
                    <FaQuoteRight className="text-[#2275AB]" size={17} />
                  </div>
                </div>
              </div>
              <div className="p-2 lg:p-4">
                <p className="text-gray-700 mb-4">"{item.message}"</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonial;
