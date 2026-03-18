import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useIncidents } from "@/hooks/useIncidents";
import { IncidentList } from "@/components/incidents/IncidentList";

const STATUSES = ["", "OPEN", "INVESTIGATING", "RESOLVED"];
const SEVERITIES = ["", "P0", "P1", "P2", "P3"];

export function Dashboard() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [severity, setSeverity] = useState("");
  const { incidents, loading, error, refetch } = useIncidents({
    status: status || undefined,
    severity: severity || undefined,
  });

  const open = incidents.filter((i) => i.status === "OPEN").length;
  const investigating = incidents.filter((i) => i.status === "INVESTIGATING").length;
  const resolved = incidents.filter((i) => i.status === "RESOLVED").length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Incident Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track, investigate, and resolve incidents</p>
        </div>
        <button
          onClick={() => navigate("/incidents/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-blue-700"
        >
          + New Incident
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Open", count: open, color: "text-red-600" },
          { label: "Investigating", count: investigating, color: "text-yellow-600" },
          { label: "Resolved", count: resolved, color: "text-green-600" },
        ].map(({ label, count, color }) => (
          <div key={label} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <div className={`text-2xl font-bold ${color}`}>{count}</div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {STATUSES.map((s) => <option key={s} value={s}>{s || "All Statuses"}</option>)}
        </select>
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {SEVERITIES.map((s) => <option key={s} value={s}>{s || "All Severities"}</option>)}
        </select>
        <button onClick={refetch} className="text-sm text-blue-600 hover:underline ml-auto">
          ↻ Refresh
        </button>
      </div>

      <IncidentList incidents={incidents} loading={loading} error={error} />
    </div>
  );
}