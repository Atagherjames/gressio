import { z } from 'zod';

const passwordSchema = z.string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters long.')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter.')
  .regex(/[0-9]/, 'Password must contain at least one number.')
  .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character.');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nigerianPhoneRegex = /^(?:\+?234|0)[789][01]\d{8}$/;

const identifierSchema = z.string()
  .min(1, 'Email/Phone number is required')
  .refine(
    (val) => emailRegex.test(val) || nigerianPhoneRegex.test(val),
    'Must be a valid email or Nigerian phone number'
  );

export const signupSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  identifier: identifierSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  identifier: identifierSchema,
  password: z.string().min(1, 'Password is required'),
});

export const resetPasswordSchema = z.object({
  newPassword: passwordSchema,
  confirmPassword: z.string().min(1, 'Confirm Password is required'),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type SignupSchema = z.infer<typeof signupSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;

export const forgotPasswordSchema = z.object({
  identifier: identifierSchema,
});
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export const jambRegSchema = z.string()
  .min(1, 'JAMB registration number is required')
  .regex(/^[0-9]{8,12}[a-zA-Z]{2}$/, 'Must be a valid JAMB registration number (e.g. 12345678AB)');



