import client from "./client";
import { ActionItem, CreateActionItemPayload } from "@/types/actionItem";

export const getActionItems = (postmortemId: number) =>
  client.get<ActionItem[]>("/action-items/", { params: { postmortem_id: postmortemId } }).then((r) => r.data);

export const createActionItem = (payload: CreateActionItemPayload) =>
  client.post<ActionItem>("/action-items/", payload).then((r) => r.data);

export const completeActionItem = (id: number) =>
  client.patch<ActionItem>(`/action-items/${id}/complete`).then((r) => r.data);

export const deleteActionItem = (id: number) =>
  client.delete(`/action-items/${id}`).then((r) => r.data);