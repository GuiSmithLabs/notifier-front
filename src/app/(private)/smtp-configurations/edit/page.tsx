"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { SmtpConfigurationForm } from "@/components/smtp-configuration-form";
import { useSmtpConfiguration } from "@/hooks/use-smtp-configuration";

// A rota é estática: o id vem por query string (/smtp-configurations/edit/?id=...)
function EditSmtpConfiguration() {
  const { t } = useTranslation();
  const { configuration, state } = useSmtpConfiguration(useSearchParams().get("id"));

  if (state === "loading") return <CircularProgress aria-label={t("common.loading")} />;
  if (state !== "ready" || !configuration) {
    return (
      <Alert severity="error">
        {t(
          state === "notFound"
            ? "smtpConfigurations.errors.notFound"
            : "smtpConfigurations.errors.loadFailed",
        )}
      </Alert>
    );
  }
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        {t("smtpConfigurations.editTitle")}
      </Typography>
      <SmtpConfigurationForm configuration={configuration} />
    </>
  );
}

export default function EditSmtpConfigurationPage() {
  return (
    <Suspense>
      <EditSmtpConfiguration />
    </Suspense>
  );
}
