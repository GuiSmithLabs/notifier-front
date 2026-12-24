"use client";

import { useCallback } from "react";
import { smtpMessageClient } from "@/clients/smtp-message-client";
import { useList } from "./use-list";
import { useResource } from "./use-resource";

export function useSmtpMessage(id: string | null) {
  const load = useCallback(() => smtpMessageClient.get(id as string), [id]);
  const loadAttempts = useCallback(() => smtpMessageClient.attempts(id as string), [id]);
  const { data, state } = useResource(id ? load : null);
  const attempts = useList(id ? loadAttempts : null);

  return { message: data, state, attempts: attempts.items, attemptsFailed: attempts.failed };
}
