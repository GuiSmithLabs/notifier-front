import { fetchAllPages } from "./fetch-all-pages";
import { request } from "./http-client";

export type SmtpMessageStatus = "PENDING" | "PROCESSING" | "SENT" | "FAILED";

export interface SmtpMessage {
  id: string;
  configurationId: string;
  status: SmtpMessageStatus;
  recipient: string;
  subject: string;
  html: string;
  createdAt: string;
  scheduledAt: string | null;
}

export interface SmtpMessageAttempt {
  id: string;
  messageId: string;
  createdAt: string;
  success: boolean;
  error: string | null;
}

export interface CreateSmtpMessageInput {
  projectId: string;
  configurationId: string;
  recipient: string;
  subject: string;
  html: string;
  // ISO 8601; ausente = enviar assim que possível
  scheduledAt?: string;
}

const BASE = "/v1/smtp-message";
const byId = (id: string) => `${BASE}/${encodeURIComponent(id)}`;

export const smtpMessageClient = {
  // Com JWT de administrador a API exige o projeto na consulta
  listAll: (projectId: string) =>
    fetchAllPages<SmtpMessage>(`${BASE}?projectId=${encodeURIComponent(projectId)}`),
  get: (id: string) => request<SmtpMessage>(byId(id)),
  attempts: (id: string) => fetchAllPages<SmtpMessageAttempt>(`${byId(id)}/attempts`),
  create: (input: CreateSmtpMessageInput) =>
    request<SmtpMessage>(BASE, { method: "POST", body: input }),
  remove: (id: string) => request<void>(byId(id), { method: "DELETE" }),
};
