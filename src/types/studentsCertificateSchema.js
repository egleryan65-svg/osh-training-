
import { z } from "zod";

export const studentSchema = z.object({
  fullName: z.string().min(3, "Full Name is required"),
  certificateNo: z.string().min(1, "Certificate No is required"),
  courseName: z.string().min(2, "Course Name is required"),
  date: z.string().min(1, "Date is required"),
  cnic: z
    .string()
    .min(13, "CNIC/Passport No is required")
    .max(20, "Too long"),
  institute: z.string().min(2, "Institute Name is required"),
});
