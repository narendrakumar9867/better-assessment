import { z } from "zod";

export const incidentSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description required"),
  severity: z.enum(["P0", "P1", "P2", "P3"]),
  affected_service: z.string().min(1, "Affected service required"),
});

export type IncidentFormData = z.infer<typeof incidentSchema>;
