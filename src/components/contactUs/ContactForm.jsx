"use client"
import React from 'react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactFormSchema } from '@/types/contactForm'
import axios from 'axios'
import { useSnackbar } from '@/hooks/useSnackbar'

const ContactForm = () => {

  const snackbar = useSnackbar()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(contactFormSchema),
  });

 const onSubmit = async (data) => {
  try {
    const response = await axios.post("/api/admin/contact", data);

    if (response.data.success) {
      snackbar("Message sent successfully!", "success");
      reset(); // clear form
    } else {
      snackbar("Failed to send message.", "error");
    }
  } catch (error) {
     console.error("Submit error:", error);
      snackbar("Something went wrong.", "error");
  }
};

  return (
    <div className="max-w-[1200px] mx-auto my-[40px] bg-[#2275AB29] rounded-md">
      <div className='flex md:flex-row flex-col justify-center items-center relative'>
        <div className='lg:px-5 px-2 py-[30px] w-[90%] mx-auto lg:w-[62%]'>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <input
              type="text"
              placeholder="Name"
              {...register("name")}
              className='w-full border-[0.5px] border-[#69727d] px-5 py-2 h-[60px] mb-3 rounded-lg placeholder:text-[18px]'
            />
            {errors.name && <p className="text-red-500 mb-2 text-sm">{errors.name.message}</p>}

            <input
              type="text"
              placeholder="Phone Number"
              {...register("phone")}
              className='w-full border-[0.5px] border-[#69727d] px-5 py-2 h-[60px] mb-3 rounded-lg placeholder:text-[18px]'
            />
            {errors.phone && <p className="text-red-500 mb-2 text-sm">{errors.phone.message}</p>}

            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className='w-full border-[0.5px] border-[#69727d] px-5 py-2 h-[60px] mb-3 rounded-lg placeholder:text-[18px]'
            />
            {errors.email && <p className="text-red-500 mb-2 text-sm">{errors.email.message}</p>}

            <textarea
              placeholder="Message"
              rows={4}
              {...register("message")}
              className='w-full border-[0.5px] border-[#69727d] px-5 py-2 mb-3 rounded-lg placeholder:text-[18px]'
            />
            {errors.message && <p className="text-red-500 mb-2 text-sm">{errors.message.message}</p>}

            <div>
              <button type="submit" className='bg-[#0A7FC3] hover:bg-black font-semibold text-[16px] text-white text-center w-full py-[14px] mb-4 rounded-lg'>
                Send
              </button>
            </div>
          </form>
        </div>
        <div className='lg:w-[38%] lg:block hidden p-3 mx-auto md:mx-0'>
          <Image src="/oshCode.png" layout='responsive' width={100} height={100} alt='hero' />
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
