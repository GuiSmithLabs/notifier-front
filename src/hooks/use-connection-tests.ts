"use client";

import { useCallback } from "react";
import { smtpConfigurationClient } from "@/clients/smtp-configuration-client";
import { useList } from "./use-list";

// Histórico de testes da configuração, do mais novo ao mais antigo
// `id` ausente = configuração ainda não criada: não há o que carregar
export function useConnectionTests(id?: string) {
  const load = useCallback(() => smtpConfigurationClient.listTests(id as string), [id]);
  return useList(id ? load : null);
}
