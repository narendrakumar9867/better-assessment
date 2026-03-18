import { useState, useEffect, useCallback } from "react";
import { ActionItem } from "@/types/actionItem";
import { getActionItems } from "@/api/actionItems";

export function useActionItems(postmortemId: number | null) {
  const [items, setItems] = useState<ActionItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async () => {
    if (!postmortemId) return;
    try {
      setLoading(true);
      const data = await getActionItems(postmortemId);
      setItems(data);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [postmortemId]);

  useEffect(() => { fetch(); }, [fetch]);

  return { items, loading, refetch: fetch };
}