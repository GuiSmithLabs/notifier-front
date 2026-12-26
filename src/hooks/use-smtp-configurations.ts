"use client";

import { smtpConfigurationClient } from "@/clients/smtp-configuration-client";
import { useList } from "./use-list";

const load = () => smtpConfigurationClient.listAll();

export function useSmtpConfigurations() {
  const { items, loading, failed, refreshing, reload } = useList(load);
  return { configurations: items, loading, failed, refreshing, reload };
}
