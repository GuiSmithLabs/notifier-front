"use client";

import NextLink from "next/link";
import AddIcon from "@mui/icons-material/Add";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { SmtpConfigurationsGrid } from "@/components/smtp-configurations-grid";
import { useProjects } from "@/hooks/use-projects";
import { useSmtpConfigurations } from "@/hooks/use-smtp-configurations";
import { ROUTES } from "@/lib/routes";

export default function SmtpConfigurationsPage() {
  const { t } = useTranslation();
  const { configurations, loading, failed, refreshing, reload } = useSmtpConfigurations();
  const { projects, refreshing: refreshingProjects, reload: reloadProjects } = useProjects();
  // A tabela mostra o nome do projeto, então a atualização busca as duas listas
  const refresh = () => {
    reload();
    reloadProjects();
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h1">
          {t("smtpConfigurations.title")}
        </Typography>
        <Button
          component={NextLink}
          href={ROUTES.newSmtpConfiguration}
          variant="contained"
          startIcon={<AddIcon />}
        >
          {t("smtpConfigurations.new")}
        </Button>
      </Box>
      <SmtpConfigurationsGrid
        configurations={configurations}
        projects={projects}
        loading={loading}
        failed={failed}
        refreshing={refreshing || refreshingProjects}
        onRefresh={refresh}
      />
    </>
  );
}
