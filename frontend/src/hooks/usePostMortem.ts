import { useState, useEffect, useCallback } from "react";
import { PostMortem } from "@/types/postmortem";
import { getPostMortem } from "@/api/postmortems";

export function usePostMortem(incidentId: number | null) {
  const [postmortem, setPostMortem] = useState<PostMortem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    if (!incidentId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await getPostMortem(incidentId);
      setPostMortem(data);
    } catch (e) {
      // 404 means no post-mortem yet — not a real error
      setPostMortem(null);
    } finally {
      setLoading(false);
    }
  }, [incidentId]);

  useEffect(() => { fetch(); }, [fetch]);

  return { postmortem, loading, error, refetch: fetch };
}