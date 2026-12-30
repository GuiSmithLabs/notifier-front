import type { SmtpConfigurationTest } from "@/clients/smtp-configuration-client";

export const CONNECTION_STATUSES = ["untested", "working", "failing"] as const;
export type ConnectionStatus = (typeof CONNECTION_STATUSES)[number];

// Um teste anterior à última edição não vale: foi feito com os dados antigos
export const toConnectionStatus = (
  updatedAt: string,
  test: SmtpConfigurationTest | null,
): ConnectionStatus => {
  if (!test || Date.parse(test.createdAt) < Date.parse(updatedAt)) return "untested";
  return test.success ? "working" : "failing";
};
