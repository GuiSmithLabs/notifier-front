"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import {
  projectClient,
  type CreateProjectInput,
  type UpdateProjectInput,
} from "@/clients/project-client";
import { ROUTES } from "@/lib/routes";

// `id` ausente = criação; presente = edição. Ao salvar, volta para a listagem.
export function useSaveProject(id?: string) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const save = useCallback(
    async (input: CreateProjectInput | UpdateProjectInput) => {
      setSaving(true);
      setFailed(false);
      try {
        await (id
          ? projectClient.update(id, input)
          : projectClient.create(input as CreateProjectInput));
        router.push(ROUTES.projects);
      } catch {
        setFailed(true);
        setSaving(false);
      }
    },
    [id, router],
  );

  return { save, saving, failed };
}
