"use client";

import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { SmtpMessageForm } from "@/components/smtp-message-form";

export default function NewSmtpMessagePage() {
  const { t } = useTranslation();

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        {t("smtpMessages.newTitle")}
      </Typography>
      <SmtpMessageForm />
    </>
  );
}
