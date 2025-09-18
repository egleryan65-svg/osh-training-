'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Hero = () => {
  const slides = [
    {
      bg_image: 'bg-[url("/hero1.webp")]',
      chipped: 'Training Excellence',
      title: 'Comprehensive Safety Training Solutions',
      description: 'Equip yourself with industry-leading safety knowledge and certifications to enhance workplace safety and career growth.',
      buttonText: 'Learn More',
    },
    {
      bg_image: 'bg-[url("/hero2.jpg")]',
      chipped: 'Get Certified',
      title: 'Accredited Safety Certification Programs',
      description: 'Our certifications are recognized internationally, ensuring your qualifications are valued across industries and borders.',
      buttonText: 'Learn More',
    },
    {
      bg_image: 'bg-[url("/hero3.webp")]',
      chipped: 'Learn Your Way',
      title: 'Flexible Learning, Anytime, Anywhere',
      description: 'Choose from online, in-person, or hybrid formats to fit your schedule and learning preferences.',
      buttonText: 'Learn More',
    },
  ];

  const [isNavigationEnabled, setIsNavigationEnabled] = useState(true);
  const slideRefs = useRef([]);
  const animatedSlides = useRef(new Set()); // 👈 To track animated slides

  useEffect(() => {
    const checkWidth = () => {
      setIsNavigationEnabled(window.innerWidth >= 768);
    };

    checkWidth();
    window.addEventListener('resize', checkWidth);

    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const animateSlide = (index) => {
    // 👇 Animate only if this slide hasn't already been animated
    if (animatedSlides.current.has(index)) return;

    const currentSlide = slideRefs.current[index];
    if (!currentSlide) return;

    const [chipRef, titleRef, descRef, buttonRef] = currentSlide.children;

    gsap.fromTo(
      chipRef,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
    );
    gsap.fromTo(
      titleRef,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.4 }
    );
    gsap.fromTo(
      descRef,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.6 }
    );
    gsap.fromTo(
      buttonRef,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.8 }
    );

    animatedSlides.current.add(index); // ✅ Mark as animated
  };

  return (
    <div className="w-full mx-auto">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={isNavigationEnabled}
        pagination={{ clickable: true }}
        spaceBetween={30}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        slidesPerView={1}
        loop={true}
        onSlideChange={(swiper) => animateSlide(swiper.realIndex)}
        onSwiper={(swiper) => {
          setTimeout(() => animateSlide(swiper.realIndex), 100); // First slide animation
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={`relative ${slide.bg_image} bg-cover bg-center w-full h-[600px]`}>
              <div className="absolute inset-0 bg-black/60 z-0"></div>

              <div
                className="relative z-10 w-full max-w-[1070px] mx-auto h-full p-8 flex text-white flex-col items-center justify-center"
                ref={(el) => (slideRefs.current[index] = el)}
              >
                <p className="text-[16px] tracking-[1px] font-bold bg-[rgba(50,100,131,0.6)] px-[20px] py-[6px] rounded-lg uppercase font-sans">
                  {slide.chipped}
                </p>
                <h2 className="text-[26px] md:text-[36px] lg:text-[52px] font-bold my-2 text-center">
                  {slide.title}
                </h2>
                <p className="mb-6 max-w-[740px] text-[16px] md:text-[20px] lg:text-[24px] text-center">
                  {slide.description}
                </p>
                <button className="border-2 rounded-2xl tracking-[2px] text-[14px] hover:bg-[#2275AB] hover:border-[#2275AB] font-semibold uppercase px-[30px] py-[8px] transition">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;
