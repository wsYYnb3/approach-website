import { z } from "zod";

export const SUPPORT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  reasonMax: 5000,
} as const;

export const supportFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(SUPPORT_LIMITS.nameMax, `Name must be ${SUPPORT_LIMITS.nameMax} characters or less`),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(SUPPORT_LIMITS.emailMax, `Email must be ${SUPPORT_LIMITS.emailMax} characters or less`)
    .email("Enter a valid email address"),
  reason: z
    .string()
    .trim()
    .min(1, "Reason is required")
    .max(SUPPORT_LIMITS.reasonMax, `Reason must be ${SUPPORT_LIMITS.reasonMax} characters or less`),
});

export type SupportFormValues = z.infer<typeof supportFormSchema>;
