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
import { ROUTES } from "@/lib/routes";

interface SmtpConfigurationsGridProps {
  configurations: SmtpConfiguration[];
  projects: Project[];
  loading: boolean;
  failed: boolean;
}

export function SmtpConfigurationsGrid({
  configurations,
  projects,
  loading,
  failed,
}: SmtpConfigurationsGridProps) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const dateTime = useDateTimeFormat();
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
        field: "updatedAt",
        headerName: t("smtpConfigurations.columns.updatedAt"),
        type: "dateTime",
        width: 170,
        valueGetter: (value: string) => new Date(value),
        valueFormatter: (value: Date) => dateTime.format(value),
      },
    ],
    [t, dateTime, projectNames],
  );

  if (failed) return <Alert severity="error">{t("smtpConfigurations.errors.loadFailed")}</Alert>;

  return (
    <DataGrid
      rows={configurations}
      columns={columns}
      loading={loading}
      showToolbar
      disableRowSelectionOnClick
      onRowClick={({ id }) => router.push(ROUTES.editSmtpConfiguration(String(id)))}
      pageSizeOptions={[10, 25, 50, 100]}
      initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
      localeText={
        (i18n.language === "en-US" ? enUS : ptBR).components.MuiDataGrid.defaultProps.localeText
      }
      sx={{ "& .MuiDataGrid-row": { cursor: "pointer" }, minHeight: 320 }}
    />
  );
}
