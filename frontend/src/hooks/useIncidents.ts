import { useState, useEffect, useCallback } from "react";
import { Incident } from "@/types/incident";
import { getIncidents } from "@/api/incidents";

export function useIncidents(filters?: { status?: string; severity?: string }) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getIncidents(filters);
      setIncidents(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load incidents");
    } finally {
      setLoading(false);
    }
  }, [filters?.status, filters?.severity]);

  useEffect(() => { fetch(); }, [fetch]);

  return { incidents, loading, error, refetch: fetch };
}