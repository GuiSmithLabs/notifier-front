import { fetchAllPages } from "./fetch-all-pages";
import { request } from "./http-client";

export interface SmtpConfiguration {
  id: string;
  projectId: string;
  name: string;
  description: string;
  fromName: string;
  fromEmail: string;
  host: string;
  port: string;
  username: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSmtpConfigurationInput {
  projectId: string;
  name: string;
  description: string;
  fromName: string;
  fromEmail: string;
  host: string;
  port: string;
  username: string;
  password: string;
}

// A senha é opcional na edição: só é enviada quando o usuário digita uma nova
export type UpdateSmtpConfigurationInput = Partial<
  Omit<CreateSmtpConfigurationInput, "projectId">
> & {
  active?: boolean;
};

export interface SmtpConfigurationTest {
  id: string;
  smtpConfigurationId: string;
  success: boolean;
  error: string | null;
  createdAt: string;
}

const BASE = "/v1/smtp-configuration";
const byId = (id: string) => `${BASE}/${encodeURIComponent(id)}`;

export const smtpConfigurationClient = {
  listAll: () => fetchAllPages<SmtpConfiguration>(BASE),
  get: (id: string) => request<SmtpConfiguration>(byId(id)),
  create: (input: CreateSmtpConfigurationInput) =>
    request<SmtpConfiguration>(BASE, { method: "POST", body: input }),
  update: (id: string, input: UpdateSmtpConfigurationInput) =>
    request<SmtpConfiguration>(byId(id), { method: "PATCH", body: input }),
  listTests: (id: string) => fetchAllPages<SmtpConfigurationTest>(`${byId(id)}/tests`),
  // A API devolve os testes do mais novo para o mais antigo
  latestTest: async (id: string): Promise<SmtpConfigurationTest | null> => {
    const { data } = await request<{ data: SmtpConfigurationTest[] }>(`${byId(id)}/tests?size=1`);
    return data[0] ?? null;
  },
  // 204 quando a conexão com o servidor SMTP funciona; 422 com o motivo quando falha
  verify: (id: string) => request<void>(`${byId(id)}/verify`),
};
