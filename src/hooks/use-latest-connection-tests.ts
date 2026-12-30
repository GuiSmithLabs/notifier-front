"use client";

import { useCallback, useMemo } from "react";
import {
  smtpConfigurationClient,
  type SmtpConfiguration,
  type SmtpConfigurationTest,
} from "@/clients/smtp-configuration-client";
import { useList } from "./use-list";

type Entry = [id: string, test: SmtpConfigurationTest | null];

// Último teste de cada configuração. Sem entrada no mapa = ainda carregando ou a consulta falhou.
export function useLatestConnectionTests(configurations: SmtpConfiguration[]) {
  const load = useCallback(async () => {
    const results = await Promise.allSettled(
      configurations.map(async ({ id }): Promise<Entry> => [
        id,
        await smtpConfigurationClient.latestTest(id),
      ]),
    );
    return results.flatMap((result) => (result.status === "fulfilled" ? [result.value] : []));
  }, [configurations]);
  // Lista vazia muda de identidade a cada render: não há o que carregar
  const { items } = useList(configurations.length ? load : null);

  return useMemo(() => new Map(items), [items]);
}
