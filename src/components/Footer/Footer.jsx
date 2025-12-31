import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


const Footer = () => {
  return (
    <div className="bg-[#2275AB29] p-3 md:p-10">
      <div className="max-w-[1200px] mx-auto flex md:flex-row flex-col gap-6">
        <div className="md:w-[50%] pl-3">
          <Image
            className="mb-5"
            src="/logos.png"
            width={85}
            height={85}
            alt="Footer - logo"
          />
          <p className=" font-nunito text-[16px] text-[#2275AB]">
            OSH offers a range of certifications in workplace safety, health,
            and incident reduction, helping teams establish a safer environment.
            Our qualifications are designed to improve safety practices and
            health awareness across all sectors.
          </p>
        </div>
        <div className="md:w-[25%] px-3 text-[#2275AB] font-nunito">
          <h6 className="mb-5 text-[19px] font-bold">USEFUL LINK</h6>
          <ul className=" space-y-2">
            <li className="text-[18px] font-medium"><Link href="/">Home </Link></li>
            <li className="text-[18px] font-medium"><Link href="/qualifications">Qualifications</Link></li>
            <li className="text-[18px] font-medium"><Link href="/aboutUs">About Us</Link></li>
            <li className="text-[18px] font-medium"><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className="md:w-[25%] px-3 text-[#2275AB] font-nunito">
          <h6 className="mb-5 text-[19px] font-bold uppercase">Get In Touch</h6>
          <ul className=" space-y-2">
            <li className="text-[18px] font-medium"><Link href="tel:+447476951200">Tel: +447476951200</Link></li>
            <li className="text-[18px] font-medium"><Link href="mailto:info@oshtrainings.uk">Email:info@oshtrainings.uk</Link></li>
            <li className="text-[18px] font-medium flex gap-x-5"><FaFacebook className="" size={26} /><FaInstagram size={26}/> <FaXTwitter size={26} /></li>
            <li className="text-[18px] font-medium">Established in 2013</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
