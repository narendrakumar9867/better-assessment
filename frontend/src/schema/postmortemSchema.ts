import { z } from "zod";

export const postmortemSchema = z.object({
  what_happened: z.string().min(10, "What happened must be at least 10 characters"),
  root_cause: z.string().min(10, "Root cause must be at least 10 characters"),
  impact: z.string().min(10, "Impact must be at least 10 characters"),
  resolution_steps: z.string().min(10, "Resolution steps must be at least 10 characters"),
  lessons_learned: z.string().min(10, "Lessons learned must be at least 10 characters"),
});

export type PostMortemFormData = z.infer<typeof postmortemSchema>;

export const actionItemSchema = z.object({
  description: z.string().min(5, "Description must be at least 5 characters"),
  owner: z.string().min(1, "Owner is required"),
  due_date: z.string().min(1, "Due date is required"),
});

export type ActionItemFormData = z.infer<typeof actionItemSchema>;