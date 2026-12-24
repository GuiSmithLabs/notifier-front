"use client";

import { useCallback } from "react";
import { smtpConfigurationClient } from "@/clients/smtp-configuration-client";
import { useResource } from "./use-resource";

export function useSmtpConfiguration(id: string | null) {
  const load = useCallback(() => smtpConfigurationClient.get(id as string), [id]);
  const { data, state } = useResource(id ? load : null);
  return { configuration: data, state };
}
