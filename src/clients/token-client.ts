import { fetchAllPages } from "./fetch-all-pages";
import { request } from "./http-client";

export interface Token {
  id: string;
  active: boolean;
  projectId: string;
  createdAt: string;
  lastUsedAt: string | null;
}

// O token em texto puro só vem na criação e nunca mais pode ser consultado
export interface CreatedToken extends Token {
  token: string;
}

const base = (projectId: string) => `/v1/projects/${encodeURIComponent(projectId)}/tokens`;

export const tokenClient = {
  listAll: (projectId: string) => fetchAllPages<Token>(base(projectId)),
  create: (projectId: string) => request<CreatedToken>(base(projectId), { method: "POST" }),
  setActive: (projectId: string, id: string, active: boolean) =>
    request<Token>(`${base(projectId)}/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: { active },
    }),
  remove: (projectId: string, id: string) =>
    request<void>(`${base(projectId)}/${encodeURIComponent(id)}`, { method: "DELETE" }),
};
