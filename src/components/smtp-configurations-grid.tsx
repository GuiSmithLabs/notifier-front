"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { enUS, ptBR } from "@mui/x-data-grid/locales";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import { useTranslation } from "react-i18next";
import type { Project } from "@/clients/project-client";
import type { SmtpConfiguration } from "@/clients/smtp-configuration-client";
import { useDateTimeFormat } from "@/hooks/use-date-time-format";
import { useLatestConnectionTests } from "@/hooks/use-latest-connection-tests";
import { CONNECTION_STATUSES, toConnectionStatus } from "@/lib/connection-status";
import { ROUTES } from "@/lib/routes";
import { ConnectionStatusChip } from "./connection-status-chip";
import { DateTimeWithSeconds } from "./date-time-with-seconds";
import { GridToolbarControls } from "./grid-toolbar-controls";

interface SmtpConfigurationsGridProps {
  configurations: SmtpConfiguration[];
  projects: Project[];
  loading: boolean;
  failed: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export function SmtpConfigurationsGrid({
  configurations,
  projects,
  loading,
  failed,
  refreshing,
  onRefresh,
}: SmtpConfigurationsGridProps) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const dateTime = useDateTimeFormat();
  const tests = useLatestConnectionTests(configurations);
  const projectNames = useMemo(
    () => new Map(projects.map((project) => [project.id, project.name])),
    [projects],
  );

  const columns = useMemo<GridColDef<SmtpConfiguration>[]>(
    () => [
      { field: "name", headerName: t("smtpConfigurations.columns.name"), flex: 1, minWidth: 160 },
      {
        field: "projectId",
        headerName: t("common.project"),
        flex: 1,
        minWidth: 160,
        valueGetter: (value: string) => projectNames.get(value) ?? value,
      },
      {
        field: "fromEmail",
        headerName: t("smtpConfigurations.columns.fromEmail"),
        flex: 1.2,
        minWidth: 200,
      },
      {
        field: "host",
        headerName: t("smtpConfigurations.columns.server"),
        flex: 1,
        minWidth: 180,
        valueGetter: (_value, row) => `${row.host}:${row.port}`,
      },
      {
        field: "active",
        headerName: t("smtpConfigurations.columns.active"),
        type: "boolean",
        width: 120,
        renderCell: ({ value }) => (
          <Chip
            size="small"
            color={value ? "success" : "default"}
            label={value ? t("common.active") : t("common.inactive")}
            variant="outlined"
          />
        ),
      },
      {
        field: "lastTest",
        headerName: t("smtpConfigurations.columns.lastTest"),
        type: "singleSelect",
        width: 160,
        valueOptions: CONNECTION_STATUSES.map((value) => ({
          value,
          label: t(`smtpConfigurations.connection.${value}`),
        })),
        valueGetter: (_value, row) => {
          const test = tests.get(row.id);
          return test === undefined ? undefined : toConnectionStatus(row.updatedAt, test);
        },
        renderCell: ({ value }) => (value ? <ConnectionStatusChip status={value} /> : "—"),
      },
      {
        field: "lastTestAt",
        headerName: t("smtpConfigurations.columns.lastTestAt"),
        type: "dateTime",
        width: 200,
        // Teste que não vale mais (configuração editada depois) não mostra data
        valueGetter: (_value, row) => {
          const test = tests.get(row.id);
          return test && toConnectionStatus(row.updatedAt, test) !== "untested"
            ? new Date(test.createdAt)
            : null;
        },
        renderCell: ({ value }) => (value ? <DateTimeWithSeconds value={value} /> : "—"),
      },
      {
        field: "updatedAt",
        headerName: t("smtpConfigurations.columns.updatedAt"),
        type: "dateTime",
        width: 170,
        valueGetter: (value: string) => new Date(value),
        valueFormatter: (value: Date) => dateTime.format(value),
      },
    ],
    [t, dateTime, projectNames, tests],
  );

  return (
    <>
      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("smtpConfigurations.errors.loadFailed")}
        </Alert>
      )}
      <DataGrid
        rows={configurations}
        columns={columns}
        loading={loading || refreshing}
        showToolbar
        slotProps={{ toolbar: { mainControls: <GridToolbarControls onRefresh={onRefresh} /> } }}
        disableRowSelectionOnClick
        onRowClick={({ id }) => router.push(ROUTES.editSmtpConfiguration(String(id)))}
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
