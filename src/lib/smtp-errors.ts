import { ApiError } from "@/clients/http-client";

export interface SmtpActionError {
  kind: "verification" | "genericError";
  // Motivo devolvido pelo servidor SMTP, quando houver
  detail?: string;
}

// 422 = a API tentou conectar no servidor SMTP e a verificação falhou
export const toSmtpActionError = (err: unknown): SmtpActionError =>
  err instanceof ApiError && err.status === 422
    ? { kind: "verification", detail: err.message }
    : { kind: "genericError" };
