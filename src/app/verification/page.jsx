"use client";
import dynamic from "next/dynamic";
import Hero from "@/components/verification/Hero";

const VerificationForm = dynamic(
  () => import("@/components/verification/VerificationForm"),
  { ssr: false }
);

const page = () => {
  return (
    <div>
      <Hero />
      <VerificationForm />
    </div>
  )
}

export default page
