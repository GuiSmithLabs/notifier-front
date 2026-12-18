"use client";

import { useEffect, useState } from "react";
import { userClient, type User } from "@/clients/user-client";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void userClient
      .listAll()
      .then((result) => active && setUsers(result))
      .catch(() => active && setFailed(true))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { users, loading, failed };
}
