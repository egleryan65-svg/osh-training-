import {z} from "zod"

export const contactFormSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
    email: z.string().email('Invalid email'),
    message: z.string().min(5, 'Message must be at least 5 characters'),
}) 