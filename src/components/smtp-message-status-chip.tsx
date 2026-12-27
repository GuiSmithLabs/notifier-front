"use client";

import Chip from "@mui/material/Chip";
import { useTranslation } from "react-i18next";
import type { SmtpMessageStatus } from "@/clients/smtp-message-client";

const COLORS = {
  PENDING: "warning",
  PROCESSING: "info",
  SENT: "success",
  FAILED: "error",
} as const;

export function SmtpMessageStatusChip({ status }: { status: SmtpMessageStatus }) {
  const { t } = useTranslation();
  return (
    <Chip
      size="small"
      variant="outlined"
      color={COLORS[status]}
      label={t(`smtpMessages.status.${status}`)}
    />
  );
}
