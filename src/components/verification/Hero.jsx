import React from "react";

const Hero = () => {
  return (
    <div>
      <div className="py-[60px] bg-[#0A7FC3] rounded-b-[50px] mb-5">
        <h3 className="text-center text-white text-[28px]  md:text-[38px]  font-semibold ">
          Verification Portal
        </h3>
      </div>
      <div className=" max-w-[1208px] mx-auto mb-[40px]">
        <div>
          <h3 className=" uppercase text-[#2275AB] my-[40px] text-[28px] md:text-[38px] mb-7 font-semibold text-center">
            VERIFY YOUR CERTIFICATE
          </h3>
        </div>
        <div>
            <p className=" text-center mb-9 text-[16px] font-nunito px-2">OSH regularly receives requests from employers, recruitment agencies, Higher Education institutions, and other organizations to confirm that an individual holds an OSH qualification. It is important to OSH that organizations can validate qualifications to maintain workplace safety. We take all reports of fraudulent Certificates and Parchments very seriously, and we advise all students to keep these documents secure to prevent fraud.</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
