"use client";

import { useCallback, useState } from "react";
import { tokenClient, type CreatedToken, type Token } from "@/clients/token-client";
import { useList } from "./use-list";

export function useProjectTokens(projectId: string) {
  const load = useCallback(() => tokenClient.listAll(projectId), [projectId]);
  const { items: tokens, loading, failed, refreshing, reload } = useList(load);
  const [busy, setBusy] = useState(false);
  const [actionFailed, setActionFailed] = useState(false);
  // Único momento em que o token em texto puro existe no navegador
  const [created, setCreated] = useState<CreatedToken | null>(null);

  const run = useCallback(
    async (action: () => Promise<void>) => {
      setBusy(true);
      setActionFailed(false);
      try {
        await action();
        reload();
      } catch {
        setActionFailed(true);
      } finally {
        setBusy(false);
      }
    },
    [reload],
  );

  return {
    tokens,
    loading,
    failed,
    refreshing,
    // Atualizar também dispensa o aviso de uma ação anterior que falhou
    refresh: () => {
      setActionFailed(false);
      reload();
    },
    busy,
    actionFailed,
    created,
    dismissCreated: () => setCreated(null),
    create: () => run(async () => setCreated(await tokenClient.create(projectId))),
    toggle: (token: Token) =>
      run(async () => void (await tokenClient.setActive(projectId, token.id, !token.active))),
    remove: (token: Token) => run(() => tokenClient.remove(projectId, token.id)),
  };
}
