"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams, useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { verificationFormSchema } from "../../types/verificationFormSchema";
import axios from "axios";
import Image from "next/image";

const VerificationForm = () => {
  const [verifiedStudent, setVerifiedStudent] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [formVisible, setFormVisible] = useState(true);

  const searchParams = useSearchParams();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(verificationFormSchema),
  });

  const fetchFromURL = async () => {
    const fullName = searchParams.get("full_name");
    const certificateNo = searchParams.get("certificate_no");

    if (fullName && certificateNo) {
      setFormVisible(false); // hide form

      try {
        const res = await axios.post(`/api/admin/verify`, {
          name: fullName,
          certificateNo: certificateNo,
        });

        if (res.data.success) {
          setVerifiedStudent(res.data.student);
          setErrorMsg("");
        } else {
          setVerifiedStudent(null);
          setErrorMsg("No matching certificate found.");
        }
      } catch (error) {
        setVerifiedStudent(null);
        setErrorMsg("No matching certificate found.");
      }
    }
  };

  useEffect(() => {
    fetchFromURL();
  }, [searchParams]);

  const onSubmit = async (data) => {
    const name = data.name.trim();
    const certificateNo = data.certificateNo.trim();

    router.push(
      `/verification?full_name=${encodeURIComponent(
        name
      )}&certificate_no=${encodeURIComponent(certificateNo)}`
    );
  };

  const handleReset = () => {
    setFormVisible(true);
    setVerifiedStudent(null);
    setErrorMsg("");
    reset();
    router.push("/verification");
  };

  return (
    <div className="max-w-[1200px] mx-auto p-4">
      {formVisible && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full">
              <input
                type="text"
                placeholder="Enter full Name"
                {...register("name")}
                className="w-full border border-gray-400 px-5 py-2 h-[60px] rounded-lg placeholder:text-[18px]"
              />
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </div>
            <div className="w-full">
              <input
                type="text"
                placeholder="Enter Your Certificate Number"
                {...register("certificateNo")}
                className="w-full border border-gray-400 px-5 py-2 h-[60px] rounded-lg placeholder:text-[18px]"
              />
              {errors.certificateNo && (
                <p className="text-red-500">{errors.certificateNo.message}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-all"
          >
            Verify
          </button>
        </form>
      )}

      {!formVisible && verifiedStudent && (
        <div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2  p-4 gap-y-6 md:gap-y-10 font-nunito">
            <div>
              <h6 className="text-[18px] font-bold text-[#2275AB]">
                Full Name
              </h6>
              <p className="text-[16px] border border-black md:w-[80%] w-[100%]  px-2 py-1 rounded mt-2">
                {verifiedStudent.fullName}
              </p>
            </div>
            <div>
              <h6 className="text-[18px] font-bold text-[#2275AB]">
                Certificate No
              </h6>
              <p className="text-[16px] border border-black md:w-[80%] w-[100%]  px-2 py-1 rounded mt-2">
                {verifiedStudent.certificateNo}
              </p>
            </div>
            <div>
              <h6 className="text-[18px] font-bold text-[#2275AB]">
                Course Name
              </h6>
              <p className="text-[16px] border border-black md:w-[80%] w-[100%]  px-2 py-1 rounded mt-2">
                {verifiedStudent.courseName}
              </p>
            </div>
            <div>
              <h6 className="text-[18px] font-bold text-[#2275AB]">Date</h6>
              <p className="text-[16px] border border-black md:w-[80%] w-[100%]  px-2 py-1 rounded mt-2">
                {verifiedStudent.date}
              </p>
            </div>
          </div>
          <div className="ms-4">
            <h6 className="text-[18px] font-bold  text-[#2275AB] ">
              National ID
            </h6>
            <p className="text-[16px] border border-black w-[96%] md:w-[89%] mt-2 px-2 py-1 rounded">
              {verifiedStudent.cnic}
            </p>
          </div>
          <div className="flex flex-col justify-center items-center mt-4">
            <p className="text-green-700 text-center text-[28px] font-semibold my-5 Titillium-Web">
              Your certificate is verified.
            </p>
            <Image src="/tick.png" alt="tick" width={60} height={60} />
          </div>
          <div className=" text-center">
            <button
              onClick={handleReset}
              className="mt-4 text-[#1bb0ce] text-[18px] text-center font-bold hover:text-[#2275AB] "
            >
              ➤ Verify Another Certificate
            </button>
          </div>
        </div>
      )}

      {!formVisible && errorMsg && (
        <div className="my-6 flex flex-col justify-center items-center">
          <p className="text-red-600 text-center text-[28px] font-semibold my-5 Titillium-Web">
            Sorry! No Result Found.
          </p>
          <Image src="/error.png" alt="error" width={100} height={100} />
          <button
            onClick={handleReset}
            className="mt-4 text-[#1bb0ce] text-[18px] text-center font-bold hover:text-[#2275AB] "
          >
            ➤ Verify Another Certificate
          </button>
        </div>
      )}
    </div>
  );
};

export default VerificationForm;
