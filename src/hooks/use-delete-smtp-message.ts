"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { smtpMessageClient } from "@/clients/smtp-message-client";
import { ROUTES } from "@/lib/routes";

// Depois de excluir, volta para a lista do projeto de onde a mensagem veio
export function useDeleteSmtpMessage(id: string, projectId: string | undefined) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  const remove = useCallback(async () => {
    setDeleting(true);
    setFailed(false);
    try {
      await smtpMessageClient.remove(id);
      router.push(ROUTES.smtpMessages(projectId));
    } catch {
      setFailed(true);
      setDeleting(false);
    }
  }, [id, projectId, router]);

  return { remove, deleting, failed };
}
