"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { FaEnvelopeOpenText, FaGraduationCap } from "react-icons/fa";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathName = usePathname()

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Qualifications", href: "/qualifications" },
    // { name: "Become ATC", href: "/become_atc" },
    { name: "About Us", href: "/aboutUs" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md w-full z-50 ">
      <div className="bg-[#C0DEEF] float-end pt-4 max-w-[576px] md:max-w-[676px] flex flex-wrap gap-2 justify-between w-full rounded-bl-full md:absolute relative top-0 right-0 py-4 px-20">
        <div className="flex gap-2 text-[#2275AB]">
          <FaEnvelopeOpenText className="mt-[2px]" size={16} />
          <Link className=" font-semibold text-[15px]" href="mailto:info@oshtrainings.uk">
            info@oshtrainings.uk
          </Link>
        </div>
        <div className=" text-[#2275AB]">
          <Link className=" flex gap-2 font-semibold text-[15px]" href="/verification">
          <FaGraduationCap className="" size={20} />
            Verification
          </Link>
        </div>
      </div>
      <div className="container mx-auto md:px-4 px-2 lg:px-12 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="">
          <Link href="/">
            <Image
              src="/logos.png"
              width={100}
              height={100}
              alt="Navbar - Logo"
            />{" "}
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 mt-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[20px] font-semibold hover:text-[#2275AB] Titillium-Web transition ${pathName === link.href ?  "text-[#2275AB]":"" }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 bg-white shadow-md">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`block py-2 text-gray-700 hover:text-blue-600 transition ${pathName === link.href ?  "text-[#2275AB]":"" } `}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
