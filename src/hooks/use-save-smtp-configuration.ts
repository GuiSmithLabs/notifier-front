"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import {
  smtpConfigurationClient,
  type CreateSmtpConfigurationInput,
  type UpdateSmtpConfigurationInput,
} from "@/clients/smtp-configuration-client";
import { ROUTES } from "@/lib/routes";
import { toSmtpActionError, type SmtpActionError } from "@/lib/smtp-errors";

// `id` ausente = criação; presente = edição. Ao salvar, volta para a listagem.
export function useSaveSmtpConfiguration(id?: string) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<SmtpActionError | null>(null);

  const save = useCallback(
    async (input: CreateSmtpConfigurationInput | UpdateSmtpConfigurationInput) => {
      setSaving(true);
      setError(null);
      try {
        await (id
          ? smtpConfigurationClient.update(id, input)
          : smtpConfigurationClient.create(input as CreateSmtpConfigurationInput));
        router.push(ROUTES.smtpConfigurations);
      } catch (err) {
        setError(toSmtpActionError(err));
        setSaving(false);
      }
    },
    [id, router],
  );

  return { save, saving, error };
}
