import { format, formatDistanceToNow } from "date-fns";

export const formatDate = (iso: string) =>
  format(new Date(iso), "MMM d, yyyy HH:mm");

export const formatRelative = (iso: string) =>
  formatDistanceToNow(new Date(iso), { addSuffix: true });

export const formatDuration = (minutes: number | null): string => {
  if (minutes === null) return "—";
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};