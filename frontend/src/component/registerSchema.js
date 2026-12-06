import { z } from "zod";
export const registerSchema = z.object({
    email: z.string().email("invalid email"),
    password: z.string().min(6, "password must be at least 6 characters"),
    phone: z.string().regex(/^[0-9]{10}$/,  "Phone number must be 10 digits"),
  });