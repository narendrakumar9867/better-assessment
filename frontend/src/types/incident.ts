export type Severity = "P0" | "P1" | "P2" | "P3";
export type IncidentStatus = "OPEN" | "INVESTIGATING" | "RESOLVED";

export interface Incident {
  id: number;
  title: string;
  description: string;
  severity: Severity;
  status: IncidentStatus;
  affected_service: string;
  created_at: string;
  resolved_at: string | null;
  resolution_time_minutes: number | null;
  has_postmortem: boolean;
}

export interface CreateIncidentPayload {
  title: string;
  description: string;
  severity: Severity;
  affected_service: string;
}