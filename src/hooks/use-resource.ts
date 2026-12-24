"use client";

import { useEffect, useState } from "react";
import { toLoadFailure, type LoadState } from "@/lib/load-failure";

interface ResourceResult<T> {
  load: unknown;
  data: T | null;
  state: LoadState;
}

// `load` precisa ter identidade estável (useCallback). `load` nulo = sem id na URL.
export function useResource<T>(load: (() => Promise<T>) | null) {
  const [result, setResult] = useState<ResourceResult<T> | null>(null);

  useEffect(() => {
    if (!load) return;
    let active = true;
    load()
      .then((data) => active && setResult({ load, data, state: "ready" }))
      .catch((err) => active && setResult({ load, data: null, state: toLoadFailure(err) }));
    return () => {
      active = false;
    };
  }, [load]);

  if (!load) return { data: null, state: "notFound" as LoadState };
  if (result?.load !== load) return { data: null, state: "loading" as LoadState };
  return { data: result.data, state: result.state };
}
