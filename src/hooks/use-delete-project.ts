"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { projectClient } from "@/clients/project-client";
import { ROUTES } from "@/lib/routes";

export function useDeleteProject(id: string) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  const remove = useCallback(async () => {
    setDeleting(true);
    setFailed(false);
    try {
      await projectClient.remove(id);
      router.push(ROUTES.projects);
    } catch {
      setFailed(true);
      setDeleting(false);
    }
  }, [id, router]);

  return { remove, deleting, failed };
}
