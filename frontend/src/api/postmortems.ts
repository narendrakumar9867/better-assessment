import client from "./client";
import { PostMortem, CreatePostMortemPayload, UpdatePostMortemPayload } from "@/types/postmortem";

export const getPostMortem = (incidentId: number) =>
  client.get<PostMortem>(`/postmortems/${incidentId}`).then((r) => r.data);

export const createPostMortem = (payload: CreatePostMortemPayload) =>
  client.post<PostMortem>("/postmortems/", payload).then((r) => r.data);

export const updatePostMortem = (id: number, payload: UpdatePostMortemPayload) =>
  client.put<PostMortem>(`/postmortems/${id}`, payload).then((r) => r.data);