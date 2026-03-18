import client from "./client";
import { Incident, CreateIncidentPayload } from "@/types/incident";

export const getIncidents = (params?: { status?: string; severity?: string }) =>
  client.get<Incident[]>("/incidents/", { params }).then((r) => r.data);

export const getIncident = (id: number) =>
  client.get<Incident>(`/incidents/${id}`).then((r) => r.data);

export const createIncident = (payload: CreateIncidentPayload) =>
  client.post<Incident>("/incidents/", payload).then((r) => r.data);

export const updateIncidentStatus = (id: number, status: string) =>
  client.patch<Incident>(`/incidents/${id}/status`, { status }).then((r) => r.data);

export const deleteIncident = (id: number) =>
  client.delete(`/incidents/${id}`).then((r) => r.data);