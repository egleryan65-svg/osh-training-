import { z } from 'zod';

export const verificationFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  certificateNo: z.string().min(1, "Certificate Number is required"),
});
