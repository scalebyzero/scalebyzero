import { z } from "zod";

/** Validation for the contact form. Shared by the form UI and the contact service. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80, "That name is a bit long."),
  email: z.email("Enter a valid email address.").max(120),
  company: z.string().trim().max(120).optional().default(""),
  interests: z.array(z.string().max(40)).max(10).default([]),
  budget: z.string().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(4000, "Please keep it under 4,000 characters."),
  /** Honeypot. Real visitors never see or fill this field. */
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<keyof ContactData, string[]>>;
