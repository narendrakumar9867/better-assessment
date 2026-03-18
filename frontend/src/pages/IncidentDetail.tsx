import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Incident, IncidentStatus } from "@/types/incident";
import { getIncident, updateIncidentStatus } from "@/api/incidents";
import { createPostMortem } from "@/api/postmortems";
import { createActionItem, completeActionItem, deleteActionItem } from "@/api/actionItems";
import { usePostMortem } from "@/hooks/usePostMortem";
import { useActionItems } from "@/hooks/useActionItems";
import { useAppContext } from "@/context/AppContext";
import { SeverityBadge, StatusBadge } from "@/components/common/Badge";
import { StatusTransitionButton } from "@/components/incidents/StatusTransitionButton";
import { PostMortemForm } from "@/components/postmortems/PostMortemForm";
import { PostMortemView } from "@/components/postmortems/PostMortemView";
import { ActionItemForm } from "@/components/actionItems/ActionItemForm";
import { ActionItemList } from "@/components/actionItems/ActionItemList";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { Modal } from "@/components/common/Modal";
import { formatDate, formatDuration } from "@/utils/formatDate";
import { PostMortemFormData, ActionItemFormData } from "@/schemas/postmortemSchema";

export function IncidentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { dispatch } = useAppContext();

  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(true);
  const [transitioning, setTransitioning] = useState(false);
  const [showPMForm, setShowPMForm] = useState(false);
  const [submittingPM, setSubmittingPM] = useState(false);

  const incidentId = id ? parseInt(id) : null;
  const { postmortem, refetch: refetchPM } = usePostMortem(incidentId);
  const { items, refetch: refetchItems } = useActionItems(postmortem?.id ?? null);

  const notify = (message: string, type: "success" | "error") =>
    dispatch({ type: "SET_NOTIFICATION", payload: { message, type } });

  useEffect(() => {
    if (!incidentId) return;
    getIncident(incidentId)
      .then(setIncident)
      .catch(() => notify("Failed to load incident", "error"))
      .finally(() => setLoading(false));
  }, [incidentId]);

  const handleTransition = async (status: IncidentStatus) => {
    if (!incident) return;
    try {
      setTransitioning(true);
      const updated = await updateIncidentStatus(incident.id, status);
      setIncident(updated);
      notify(`Status updated to ${status}`, "success");
    } catch (e) {
      notify(e instanceof Error ? e.message : "Failed to update status", "error");
    } finally {
      setTransitioning(false);
    }
  };

  const handlePMSubmit = async (data: PostMortemFormData) => {
    if (!incident) return;
    try {
      setSubmittingPM(true);
      await createPostMortem({ incident_id: incident.id, ...data });
      await refetchPM();
      const updated = await getIncident(incident.id);
      setIncident(updated);
      setShowPMForm(false);
      notify("Post-mortem saved", "success");
    } catch (e) {
      notify(e instanceof Error ? e.message : "Failed to save post-mortem", "error");
    } finally {
      setSubmittingPM(false);
    }
  };

  const handleAddActionItem = async (data: ActionItemFormData) => {
    if (!postmortem) return;
    await createActionItem({ postmortem_id: postmortem.id, ...data });
    await refetchItems();
    notify("Action item added", "success");
  };

  const handleComplete = async (itemId: number) => {
    await completeActionItem(itemId);
    await refetchItems();
    notify("Action item completed", "success");
  };

  const handleDelete = async (itemId: number) => {
    await deleteActionItem(itemId);
    await refetchItems();
    notify("Action item deleted", "success");
  };

  if (loading) return <LoadingSpinner size="lg" />;
  if (!incident) return <div className="text-center py-16 text-gray-500">Incident not found</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button onClick={() => navigate("/")} className="text-sm text-blue-600 hover:underline mb-4">
        ← Back to Dashboard
      </button>

      {/* Incident Header */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex gap-2 flex-wrap">
            <SeverityBadge severity={incident.severity} />
            <StatusBadge status={incident.status} />
          </div>
          <StatusTransitionButton incident={incident} onTransition={handleTransition} loading={transitioning} />
        </div>

        <h1 className="text-xl font-bold text-gray-900 mb-1">{incident.title}</h1>
        <p className="text-sm text-gray-500 mb-4">Service: {incident.affected_service}</p>
        <p className="text-sm text-gray-700 whitespace-pre-wrap">{incident.description}</p>

        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-xs text-gray-500">
          <div>Created: {formatDate(incident.created_at)}</div>
          {incident.resolved_at && (
            <div>Resolved: {formatDate(incident.resolved_at)}</div>
          )}
          {incident.resolution_time_minutes !== null && (
            <div className="text-green-600 font-medium">
              Resolution time: {formatDuration(incident.resolution_time_minutes)}
            </div>
          )}
        </div>
      </div>

      {/* Post-Mortem Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Post-Mortem</h2>
          {!postmortem && incident.status === "INVESTIGATING" && (
            <button
              onClick={() => setShowPMForm(true)}
              className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-blue-700"
            >
              + Write Post-Mortem
            </button>
          )}
        </div>

        {postmortem ? (
          <PostMortemView postmortem={postmortem} />
        ) : (
          <p className="text-sm text-gray-400">
            {incident.status === "OPEN"
              ? "Move incident to Investigating before writing a post-mortem."
              : "No post-mortem written yet."}
          </p>
        )}
      </div>

      {/* Action Items Section */}
      {postmortem && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Action Items</h2>
          <ActionItemList items={items} onComplete={handleComplete} onDelete={handleDelete} />
          <div className="mt-4">
            <ActionItemForm onSubmit={handleAddActionItem} />
          </div>
        </div>
      )}

      {showPMForm && (
        <Modal title="Write Post-Mortem" onClose={() => setShowPMForm(false)}>
          <PostMortemForm incidentId={incident.id} onSubmit={handlePMSubmit} loading={submittingPM} />
        </Modal>
      )}
    </div>
  );
}