import { z } from 'zod';

/**
 * Zod validation schema for SRISHTI 2027 committee applications.
 * Validate the role description only for returning organizers.
 */
export const applicationSchema = z.object({
  fullName: z
    .string()
    .transform((val) => val.trim())
    .pipe(
      z
        .string()
        .min(3, 'Full name must be at least 3 characters.')
        .max(80, 'Full name must be 80 characters or fewer.')
        .refine(
          (val) => /[A-Za-z]{2,}/.test(val),
          'Please enter a valid full name using alphabetic characters.'
        )
    ),
  department: z
    .string({ required_error: 'Please select your department.' })
    .min(1, 'Please select your department.'),
  semester: z.coerce
    .number({
      required_error: 'Please select your semester.',
      invalid_type_error: 'Please select your semester.',
    })
    .int('Semester must be a whole number.')
    .min(1, 'Please select a semester between 1 and 8.')
    .max(8, 'Please select a semester between 1 and 8.'),
  phoneNumber: z
    .string()
    .transform((val) => val.trim())
    .pipe(
      z
        .string()
        .regex(
          /^[6-9]\d{9}$/,
          'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).'
        )
    ),
  email: z
    .string()
    .transform((val) => val.trim())
    .pipe(
      z
        .string()
        .min(1, 'Email address is required.')
        .email('Please enter a valid email address.')
    ),
  previousExperience: z.boolean({
    required_error: 'Please indicate whether you have previous Srishti experience.',
    invalid_type_error: 'Please choose Yes or No.',
  }),
  experienceDescription: z.string().trim().optional(),
}).refine(data => !data.previousExperience || Boolean(data.experienceDescription), {
  path: ['experienceDescription'],
  message: 'Briefly describe your previous role at Srishti.',
});
