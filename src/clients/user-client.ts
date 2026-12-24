import { fetchAllPages } from "./fetch-all-pages";
import { request } from "./http-client";

export interface User {
  id: string;
  active: boolean;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  lastLoggedAt: string | null;
  language: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  language?: string;
}

export type UpdateUserInput = Partial<CreateUserInput>;

export const userClient = {
  listAll: () => fetchAllPages<User>("/v1/user"),
  get: (id: string) => request<User>(`/v1/user/${encodeURIComponent(id)}`),
  create: (input: CreateUserInput) => request<User>("/v1/user", { method: "POST", body: input }),
  update: (id: string, input: UpdateUserInput) =>
    request<User>(`/v1/user/${encodeURIComponent(id)}`, { method: "PATCH", body: input }),
};
