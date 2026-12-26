import { z } from "zod";

export const contentIdeaSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters long")
    .max(100, "Title must be 100 characters or less"),

  platform: z.enum(["YOUTUBE", "INSTAGRAM", "TIKTOK", "BLOG"], {
    error: "Please select a valid platform",
  }),

  status: z.enum(["IDEA", "SCRIPTING", "FILMING", "EDITING", "POSTED"], {
    error: "Please select a valid status",
  }),

  scheduledDate: z
    .string()
    .optional()
    .transform((value) => (value && value.trim() !== "" ? value : undefined))
    .refine(
      (value) => !value || !Number.isNaN(Date.parse(value)),
      "Please enter a valid date",
    ),

  notes: z
    .string()
    .optional()
    .transform((value) => {
      const trimmed = value?.trim();
      return trimmed ? trimmed : undefined;
    }),
});

export const signUpSchema = z.object({
  name: z
    .string()
    .optional()
    .transform((value) => {
      const trimmed = value?.trim();
      return trimmed ? trimmed : undefined;
    }),

  email: z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : value),
    z.email("Please enter a valid email address"),
  ),

  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must be 50 characters or less"),
});

export type ContentIdeaInput = z.infer<typeof contentIdeaSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
