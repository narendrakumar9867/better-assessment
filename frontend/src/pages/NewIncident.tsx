import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IncidentForm } from "@/components/incidents/IncidentForm";
import { createIncident } from "@/api/incidents";
import { IncidentFormData } from "@/schemas/incidentSchema";
import { useAppContext } from "@/context/AppContext";

export function NewIncident() {
  const navigate = useNavigate();
  const { dispatch } = useAppContext();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: IncidentFormData) => {
    try {
      setLoading(true);
      const incident = await createIncident(data);
      dispatch({ type: "SET_NOTIFICATION", payload: { message: "Incident created", type: "success" } });
      navigate(`/incidents/${incident.id}`);
    } catch (e) {
      dispatch({
        type: "SET_NOTIFICATION",
        payload: { message: e instanceof Error ? e.message : "Failed to create incident", type: "error" },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={() => navigate("/")} className="text-sm text-blue-600 hover:underline mb-4">
        ← Back to Dashboard
      </button>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">New Incident</h1>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <IncidentForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}