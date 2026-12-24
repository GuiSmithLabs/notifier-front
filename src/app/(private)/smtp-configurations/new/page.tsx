"use client";

import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { SmtpConfigurationForm } from "@/components/smtp-configuration-form";

export default function NewSmtpConfigurationPage() {
  const { t } = useTranslation();

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        {t("smtpConfigurations.newTitle")}
      </Typography>
      <SmtpConfigurationForm />
    </>
  );
}
