"use client";

import { useCallback } from "react";
import { smtpMessageClient } from "@/clients/smtp-message-client";
import { useList } from "./use-list";
import { useResource } from "./use-resource";

export function useSmtpMessage(id: string | null) {
  const load = useCallback(() => smtpMessageClient.get(id as string), [id]);
  const loadAttempts = useCallback(() => smtpMessageClient.attempts(id as string), [id]);
  const {
    data,
    state,
    refreshing,
    refreshFailed,
    reload: reloadMessage,
  } = useResource(id ? load : null);
  const attempts = useList(id ? loadAttempts : null);

  const { reload: reloadAttempts } = attempts;

  // Uma tentativa nova muda o status da mensagem: os dois são buscados juntos
  const reload = useCallback(() => {
    reloadMessage();
    reloadAttempts();
  }, [reloadMessage, reloadAttempts]);

  return {
    message: data,
    state,
    attempts: attempts.items,
    attemptsFailed: attempts.failed,
    refreshing: refreshing || attempts.refreshing,
    refreshFailed,
    reload,
  };
}
