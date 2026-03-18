import { IncidentStatus } from "@/types/incident";

export const statusColor: Record<IncidentStatus, string> = {
  OPEN: "bg-red-100 text-red-700 border border-red-200",
  INVESTIGATING: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  RESOLVED: "bg-green-100 text-green-700 border border-green-200",
};

export const statusLabel: Record<IncidentStatus, string> = {
  OPEN: "Open",
  INVESTIGATING: "Investigating",
  RESOLVED: "Resolved",
};