import { Incident } from "@/types/incident";
import { IncidentCard } from "./IncidentCard";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

interface Props {
  incidents: Incident[];
  loading: boolean;
  error: string | null;
}

export function IncidentList({ incidents, loading, error }: Props) {
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-500 text-sm py-4">{error}</div>;
  if (incidents.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-2">📋</div>
        <p>No incidents found</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      {incidents.map((i) => <IncidentCard key={i.id} incident={i} />)}
    </div>
  );
}