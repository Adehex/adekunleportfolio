import { z } from 'zod';

export const interests = [
  'Mechanical Engineering Opportunity',
  'Software Development',
  'Graphic Design',
  'Employment Opportunity',
  'Business Collaboration',
  'General Inquiry',
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(100),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  company: z.string().trim().max(120),
  interest: z.enum(interests, { error: 'Choose an area of interest.' }),
  subject: z.string().trim().min(3, 'Enter a subject.').max(120).regex(/^[^\r\n]+$/, 'Use one line for the subject.'),
  message: z.string().trim().min(12, 'Write a message of at least 12 characters.').max(4000),
});

export type ContactValues = z.infer<typeof contactSchema>;
