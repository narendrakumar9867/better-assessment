import { z } from "zod";

export const incidentSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  severity: z.enum(["P0", "P1", "P2", "P3"], { required_error: "Severity is required" }),
  affected_service: z.string().min(1, "Affected service is required"),
});

export type IncidentFormData = z.infer<typeof incidentSchema>;