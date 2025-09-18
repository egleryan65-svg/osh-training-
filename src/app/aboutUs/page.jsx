import React from "react";
import Hero from '@/components/aboutUS/Hero'
import GuidPrinciples from "@/components/aboutUS/GuidPrinciples"
import OshCode from "@/components/aboutUS/OshCode"

export const metadata = {
  title: "OSH - About",
};

const page = () => {
  return (
    <div>
      <Hero />    
      <GuidPrinciples />
      <OshCode />
    </div>
  );
};

export default page;
