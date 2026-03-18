import { ActionItem } from "./actionItem";

export interface PostMortem {
  id: number;
  incident_id: number;
  what_happened: string;
  root_cause: string;
  impact: string;
  resolution_steps: string;
  lessons_learned: string;
  created_at: string;
  action_items: ActionItem[];
}

export interface CreatePostMortemPayload {
  incident_id: number;
  what_happened: string;
  root_cause: string;
  impact: string;
  resolution_steps: string;
  lessons_learned: string;
}

export interface UpdatePostMortemPayload {
  what_happened?: string;
  root_cause?: string;
  impact?: string;
  resolution_steps?: string;
  lessons_learned?: string;
}