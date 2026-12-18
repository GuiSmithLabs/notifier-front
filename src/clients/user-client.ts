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

interface Page {
  data: User[];
  meta: { nextPage: number | null };
}

// Mesmo limite de MAX_PAGE_SIZE do backend (pagination.dto.ts)
const MAX_PAGE_SIZE = 100;

export const userClient = {
  // A API só pagina (sem filtros): carrega todas as páginas para que ordenação e filtros
  // da tabela funcionem sobre o conjunto completo, não só sobre a página visível.
  async listAll(): Promise<User[]> {
    const users: User[] = [];
    let page: number | null = 1;
    while (page !== null) {
      const result: Page = await request<Page>(`/v1/user?page=${page}&size=${MAX_PAGE_SIZE}`);
      users.push(...result.data);
      const next = result.meta.nextPage;
      // Defesa contra uma resposta malformada que nunca encerraria o laço
      page = next !== null && next > page ? next : null;
    }
    return users;
  },
  get: (id: string) => request<User>(`/v1/user/${encodeURIComponent(id)}`),
  create: (input: CreateUserInput) => request<User>("/v1/user", { method: "POST", body: input }),
  update: (id: string, input: UpdateUserInput) =>
    request<User>(`/v1/user/${encodeURIComponent(id)}`, { method: "PATCH", body: input }),
};
