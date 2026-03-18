import { Severity } from "@/types/incident";

export const severityColor: Record<Severity, string> = {
  P0: "bg-red-100 text-red-800 border border-red-300",
  P1: "bg-orange-100 text-orange-800 border border-orange-300",
  P2: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  P3: "bg-blue-100 text-blue-800 border border-blue-300",
};

export const severityLabel: Record<Severity, string> = {
  P0: "P0 — Critical",
  P1: "P1 — High",
  P2: "P2 — Medium",
  P3: "P3 — Low",
};