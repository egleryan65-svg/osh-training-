'use client'
import React from 'react'
import StudentsData from "@/components/studentsData/StudentsData"
import { useAdminAuth } from "@/hooks/useAdminAuth";

const page = () => {

   useAdminAuth();

  return (
    <div>
      <div>
        <h3 className='md:text-[24px] text-[16px] font-bold text-center'>Students Certificates</h3>
      </div>
      <StudentsData />
    </div>
  )
}

export default page
