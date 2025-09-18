import Hero from '@/components/home/Hero'
import WhatWeDo from "@/components/home/WhatWeDo"
import Qualifications from "@/components/home/Qualifications"
import OurMission from "@/components/home/OurMission"
import AboutUs from "@/components/home/AboutUs"
import Testimonial from "@/components/home/Testimonial"
import SEOHead from "@/components/SEO/Head"
import { pagesSEO, schemas } from "../config/seo";

export default function Home() {

  const combinedSchema = [
    schemas.organization,
    schemas.website,
    schemas.localBusiness
  ];


  return (
    <>
    <SEOHead
        title="Professional Safety Training & Certifications"
        description={pagesSEO.home.description}
        keywords={pagesSEO.home.keywords}
        canonical="https://www.oshtrainings.uk"
        schema={combinedSchema}
      />
   <div>
    <Hero />
    <WhatWeDo />
    <Qualifications />
    <OurMission />
    <AboutUs />
    <Testimonial />
   </div>
    </>
  );
}
