import { Incident, IncidentStatus } from "@/types/incident";

interface Props {
  incident: Incident;
  onTransition: (status: IncidentStatus) => Promise<void>;
  loading?: boolean;
}

export function StatusTransitionButton({ incident, onTransition, loading }: Props) {
  const btn = "px-4 py-2 rounded font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors";

  if (incident.status === "OPEN") {
    return (
      <button
        onClick={() => onTransition("INVESTIGATING")}
        disabled={loading}
        className={`${btn} bg-yellow-500 text-white hover:bg-yellow-600`}
      >
        {loading ? "Updating..." : "Start Investigating"}
      </button>
    );
  }

  if (incident.status === "INVESTIGATING") {
    const canResolve = incident.has_postmortem;
    return (
      <button
        onClick={() => onTransition("RESOLVED")}
        disabled={!canResolve || loading}
        title={!canResolve ? "Write a post-mortem before resolving this incident" : ""}
        className={`${btn} bg-green-600 text-white hover:bg-green-700`}
      >
        {loading ? "Resolving..." : canResolve ? "Mark Resolved" : "Mark Resolved (post-mortem required)"}
      </button>
    );
  }

  return null;
}