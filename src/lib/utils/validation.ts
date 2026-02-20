// src/lib/utils/validation.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  role: z.enum(["FREELANCER", "CLIENT"]),
});

export const projectSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  budget: z.number().positive("Budget must be positive"),
  duration: z.string().min(1, "Duration is required"),
  skillsRequired: z.array(z.string()).min(1, "At least one skill is required"),
});

export const applicationSchema = z.object({
  coverLetter: z.string().min(20, "Cover letter must be at least 20 characters"),
  proposedRate: z.number().positive("Proposed rate must be positive"),
  estimatedTime: z.string().min(1, "Estimated time is required"),
});

export const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  bio: z.string().optional(),
  hourlyRate: z.number().positive().optional(),
  skills: z.array(z.string()),
  experience: z.string().optional(),
  portfolio: z.string().url("Invalid URL").optional().or(z.literal("")),
});
