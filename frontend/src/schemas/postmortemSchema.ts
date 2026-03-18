import { z } from "zod";

export const postmortemSchema = z.object({
  what_happened: z.string().min(10),
  root_cause: z.string().min(10),
  impact: z.string().min(10),
  resolution_steps: z.string().min(10),
  lessons_learned: z.string().min(10),
});

export type PostMortemFormData = z.infer<typeof postmortemSchema>;
