"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { enUS, ptBR } from "@mui/x-data-grid/locales";
import Alert from "@mui/material/Alert";
import { useTranslation } from "react-i18next";
import type { SmtpMessage } from "@/clients/smtp-message-client";
import { useDateTimeFormat } from "@/hooks/use-date-time-format";
import { ROUTES } from "@/lib/routes";
import { GridToolbarControls } from "./grid-toolbar-controls";
import { SmtpMessageStatusChip } from "./smtp-message-status-chip";

interface SmtpMessagesGridProps {
  messages: SmtpMessage[];
  loading: boolean;
  failed: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export function SmtpMessagesGrid({
  messages,
  loading,
  failed,
  refreshing,
  onRefresh,
}: SmtpMessagesGridProps) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const dateTime = useDateTimeFormat();

  const columns = useMemo<GridColDef<SmtpMessage>[]>(
    () => [
      {
        field: "recipient",
        headerName: t("smtpMessages.columns.recipient"),
        flex: 1,
        minWidth: 200,
      },
      { field: "subject", headerName: t("smtpMessages.columns.subject"), flex: 1.5, minWidth: 220 },
      {
        field: "status",
        headerName: t("smtpMessages.columns.status"),
        type: "singleSelect",
        valueOptions: ["PENDING", "PROCESSING", "SENT", "FAILED"],
        getOptionLabel: (option) => t(`smtpMessages.status.${String(option)}`),
        width: 140,
        renderCell: ({ value }) => <SmtpMessageStatusChip status={value} />,
      },
      {
        field: "scheduledAt",
        headerName: t("smtpMessages.columns.scheduledAt"),
        type: "dateTime",
        width: 170,
        valueGetter: (value: string | null) => (value ? new Date(value) : null),
        valueFormatter: (value: Date | null) => (value ? dateTime.format(value) : ""),
      },
      {
        field: "createdAt",
        headerName: t("smtpMessages.columns.createdAt"),
        type: "dateTime",
        width: 170,
        valueGetter: (value: string) => new Date(value),
        valueFormatter: (value: Date) => dateTime.format(value),
      },
    ],
    [t, dateTime],
  );

  return (
    <>
      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("smtpMessages.errors.loadFailed")}
        </Alert>
      )}
      <DataGrid
        rows={messages}
        columns={columns}
        loading={loading || refreshing}
        showToolbar
        slotProps={{ toolbar: { mainControls: <GridToolbarControls onRefresh={onRefresh} /> } }}
        disableRowSelectionOnClick
        onRowClick={({ id }) => router.push(ROUTES.smtpMessage(String(id)))}
        pageSizeOptions={[10, 25, 50, 100]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        localeText={
          (i18n.language === "en-US" ? enUS : ptBR).components.MuiDataGrid.defaultProps.localeText
        }
        sx={{ "& .MuiDataGrid-row": { cursor: "pointer" }, minHeight: 320 }}
      />
    </>
  );
}
