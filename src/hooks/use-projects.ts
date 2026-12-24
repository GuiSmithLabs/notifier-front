"use client";

import { useEffect, useState } from "react";
import { projectClient, type Project } from "@/clients/project-client";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void projectClient
      .listAll()
      .then((result) => active && setProjects(result))
      .catch(() => active && setFailed(true))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { projects, loading, failed };
}
