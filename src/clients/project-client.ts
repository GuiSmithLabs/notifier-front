import { fetchAllPages } from "./fetch-all-pages";
import { request } from "./http-client";

export interface Project {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectInput {
  name: string;
  description?: string | null;
  active?: boolean;
}

export type UpdateProjectInput = Partial<CreateProjectInput>;

export const projectClient = {
  listAll: () => fetchAllPages<Project>("/v1/projects"),
  get: (id: string) => request<Project>(`/v1/projects/${encodeURIComponent(id)}`),
  create: (input: CreateProjectInput) =>
    request<Project>("/v1/projects", { method: "POST", body: input }),
  update: (id: string, input: UpdateProjectInput) =>
    request<Project>(`/v1/projects/${encodeURIComponent(id)}`, { method: "PATCH", body: input }),
  remove: (id: string) =>
    request<void>(`/v1/projects/${encodeURIComponent(id)}`, { method: "DELETE" }),
};
