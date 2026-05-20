import z from 'zod'
export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["STUDENT", "FACULTY", "ADMIN"]),
  profileData: z.object({}).passthrough(), // flexible for different profiles
});

export const loginSchema = z.object({
  id: z.string().min(1),
  password: z.string().min(1),
  role: z.string().min(1),
});
