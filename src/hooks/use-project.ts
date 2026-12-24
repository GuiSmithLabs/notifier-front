"use client";

import { useEffect, useState } from "react";
import { projectClient, type Project } from "@/clients/project-client";
import { toLoadFailure, type LoadState } from "@/lib/load-failure";

export function useProject(id: string | null) {
  const [project, setProject] = useState<Project | null>(null);
  const [state, setState] = useState<LoadState>("loading");

  useEffect(() => {
    if (!id) return;
    let active = true;
    void projectClient
      .get(id)
      .then((result) => {
        if (!active) return;
        setProject(result);
        setState("ready");
      })
      .catch((err) => {
        if (active) setState(toLoadFailure(err));
      });
    return () => {
      active = false;
    };
  }, [id]);

  // Sem id na URL não há o que carregar
  return { project, state: id ? state : ("notFound" as LoadState) };
}
