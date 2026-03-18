import { Severity, IncidentStatus } from "@/types/incident";
import { severityColor } from "@/utils/severityColor";
import { statusColor, statusLabel } from "@/utils/statusLabel";

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${severityColor[severity]}`}>
      {severity}
    </span>
  );
}

export function StatusBadge({ status }: { status: IncidentStatus }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${statusColor[status]}`}>
      {statusLabel[status]}
    </span>
  );
}