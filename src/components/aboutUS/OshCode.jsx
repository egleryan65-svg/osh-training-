import React from 'react'
import Image from 'next/image'

const OshCode = () => {
  return (
    <div className="max-w-[1200px] mx-auto my-[40px] bg-[#2275AB29] rounded-md">
      <div className='flex md:flex-row flex-col  relative'>
        <div className='  lg:px-5 px-2 py-[30px] w-[100%] md:w-[62%]'>
            <h3 className="uppercase text-[#2275AB] text-[28px] lg:text-[38px] font-bold lg:mb-10 mb-3 Titillium-Web text-center">
          OSH Code of Conduct
        </h3>
        <div className='flex flex-col justify-center items-center font-nunito text-[#444]'>
            <h5 className='text-[18px] font-semibold lg:mb-5 mb-2'>Objective</h5>
            <p className='text-[16px] text-center lg:mb-10 mb-3'>OSH is committed to fostering a culture of integrity, honesty, and diligence in its interactions with employees, clients, regulatory bodies, and stakeholders.</p>
             <h5 className='text-[18px] font-semibold lg:mb-5 mb-3'>Scope</h5>
            <p className='text-[16px] text-center lg:mb-10 mb-3'>The code applies to all company directors and staff, upholding the highest standards of ethical business conduct. Employees are expected to act responsibly, be reliable, and maintain the company’s integrity.</p>
        </div>
        </div>
        <div className='md:w-[38%] w-[90%] p-3 mx-auto md:mx-0'>
            <Image className='' src="/oshCode.png" layout='responsive' width={100} height={100} alt='hero' />
        </div>
      </div>
    </div>
  )
}

export default OshCode
