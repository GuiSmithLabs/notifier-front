"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { smtpMessageClient, type CreateSmtpMessageInput } from "@/clients/smtp-message-client";
import { ROUTES } from "@/lib/routes";

export function useSaveSmtpMessage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const save = useCallback(
    async (input: CreateSmtpMessageInput) => {
      setSaving(true);
      setFailed(false);
      try {
        await smtpMessageClient.create(input);
        router.push(ROUTES.smtpMessages(input.projectId));
      } catch {
        setFailed(true);
        setSaving(false);
      }
    },
    [router],
  );

  return { save, saving, failed };
}
