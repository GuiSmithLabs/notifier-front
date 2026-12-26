"use client";

import { useCallback } from "react";
import { smtpMessageClient } from "@/clients/smtp-message-client";
import { useList } from "./use-list";

// projectId nulo = nenhum projeto escolhido ainda, nada a carregar
export function useSmtpMessages(projectId: string | null) {
  const load = useCallback(() => smtpMessageClient.listAll(projectId as string), [projectId]);
  const { items, loading, failed, refreshing, reload } = useList(projectId ? load : null);
  return { messages: items, loading, failed, refreshing, reload };
}
