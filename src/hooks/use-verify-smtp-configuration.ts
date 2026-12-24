"use client";

import { useCallback, useState } from "react";
import { smtpConfigurationClient } from "@/clients/smtp-configuration-client";
import { toSmtpActionError, type SmtpActionError } from "@/lib/smtp-errors";

export type VerifyState =
  | { status: "idle" | "verifying" | "ok" }
  | {
      status: "failed";
      error: SmtpActionError;
    };

export function useVerifySmtpConfiguration(id: string) {
  const [state, setState] = useState<VerifyState>({ status: "idle" });

  const verify = useCallback(async () => {
    setState({ status: "verifying" });
    try {
      await smtpConfigurationClient.verify(id);
      setState({ status: "ok" });
    } catch (err) {
      setState({ status: "failed", error: toSmtpActionError(err) });
    }
  }, [id]);

  return { state, verify };
}
