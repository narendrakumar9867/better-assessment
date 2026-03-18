import { useNavigate } from "react-router-dom";
import { Incident } from "@/types/incident";
import { SeverityBadge, StatusBadge } from "@/components/common/Badge";
import { formatRelative, formatDuration } from "@/utils/formatDate";

export function IncidentCard({ incident }: { incident: Incident }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/incidents/${incident.id}`)}
      className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <SeverityBadge severity={incident.severity} />
            <StatusBadge status={incident.status} />
            {incident.has_postmortem && (
              <span className="text-xs bg-purple-100 text-purple-700 border border-purple-200 px-2 py-0.5 rounded font-medium">
                Post-mortem ✓
              </span>
            )}
          </div>
          <h3 className="font-semibold text-gray-800 text-sm truncate">{incident.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{incident.affected_service}</p>
        </div>
        <div className="text-right text-xs text-gray-400 shrink-0">
          <div>{formatRelative(incident.created_at)}</div>
          {incident.resolution_time_minutes !== null && (
            <div className="text-green-600 font-medium mt-1">
              Resolved in {formatDuration(incident.resolution_time_minutes)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}