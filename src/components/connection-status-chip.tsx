"use client";

import Chip from "@mui/material/Chip";
import { useTranslation } from "react-i18next";
import type { ConnectionStatus } from "@/lib/connection-status";

const COLORS = { untested: "default", working: "success", failing: "error" } as const;

export function ConnectionStatusChip({ status }: { status: ConnectionStatus }) {
  const { t } = useTranslation();
  return (
    <Chip
      size="small"
      variant="outlined"
      color={COLORS[status]}
      label={t(`smtpConfigurations.connection.${status}`)}
    />
  );
}
