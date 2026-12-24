"use client";

import { useEffect, useState } from "react";
import { userClient, type User } from "@/clients/user-client";
import { toLoadFailure, type LoadState } from "@/lib/load-failure";

export function useUser(id: string | null) {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState<LoadState>("loading");

  useEffect(() => {
    if (!id) return;
    let active = true;
    void userClient
      .get(id)
      .then((result) => {
        if (!active) return;
        setUser(result);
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
  return { user, state: id ? state : ("notFound" as LoadState) };
}
