import Image from 'next/image'
import React from 'react'

const AboutUs = () => {
  return (
    <div className="max-w-[1200px] mx-auto mb-[40px] bg-[#2275AB29] rounded-md">
      <div className='flex relative'>
        <div className=' md:px-[40px] px-5 py-[30px] w-[100%] lg:w-[68%]'>
            <h3 className="uppercase text-[#2275AB] text-[28px] md:text-[38px] font-medium mb-2 font-[Titillium Web]">
          About Us
        </h3>
        <p className='mb-4 text-[16px] text-[#444] font-sans'>OSH is dedicated to advancing workplace safety and health standards by providing top-tier training and certification programs to individuals and organizations worldwide. As an industry leader, we focus on equipping professionals in diverse sectors with the skills needed to create safer work environments. By aligning our services with regulatory standards and industry best practices, OSH helps clients foster a culture of safety that reduces risks and enhances productivity.</p>
        <p className='mb-4 text-[16px] text-[#444] font-sans'>Our global reach and commitment to quality make OSH a trusted partner for comprehensive training and certification. We collaborate with experienced trainers and qualified professionals to deliver internationally recognized programs tailored to each industry’s unique needs. At OSH, we are passionate about empowering workers, employers, and communities with the knowledge and tools required for effective workplace safety management.</p>
        </div>
        <div className='w-[27%] pt-[33px] pl-[30px] lg:block hidden'>
            <Image className='!w-full !h-[370px]' src="/aboutUsCh.png" layout='responsive' width={100} height={100} alt='hero' />
        </div>
      </div>
    </div>
  )
}

export default AboutUs
