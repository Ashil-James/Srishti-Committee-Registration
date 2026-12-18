import { z } from 'zod';

/**
 * Validation schema for the /admin JWT sign-in form.
 */
export const adminLoginSchema = z.object({
  username: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().min(1, 'Admin username or email is required.')),
  password: z
    .string()
    .min(1, 'Password is required.'),
});
