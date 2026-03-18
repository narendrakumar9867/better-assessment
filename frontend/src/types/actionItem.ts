export interface ActionItem {
  id: number;
  postmortem_id: number;
  description: string;
  owner: string;
  due_date: string;
  is_completed: boolean;
  created_at: string;
}

export interface CreateActionItemPayload {
  postmortem_id: number;
  description: string;
  owner: string;
  due_date: string;
}