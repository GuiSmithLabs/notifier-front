"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { SmtpMessageDetail } from "@/components/smtp-message-detail";
import { useSmtpMessage } from "@/hooks/use-smtp-message";

// A rota é estática: o id vem por query string (/smtp-messages/detail/?id=...)
function SmtpMessageContent() {
  const { t } = useTranslation();
  const { message, state, attempts, attemptsFailed, refreshing, refreshFailed, reload } =
    useSmtpMessage(useSearchParams().get("id"));

  if (state === "loading") return <CircularProgress aria-label={t("common.loading")} />;
  if (state !== "ready" || !message) {
    return (
      <Alert severity="error">
        {t(
          state === "notFound" ? "smtpMessages.errors.notFound" : "smtpMessages.errors.loadFailed",
        )}
      </Alert>
    );
  }
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        {t("smtpMessages.detailTitle")}
      </Typography>
      {refreshFailed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("smtpMessages.errors.loadFailed")}
        </Alert>
      )}
      <SmtpMessageDetail
        message={message}
        attempts={attempts}
        attemptsFailed={attemptsFailed}
        refreshing={refreshing}
        onRefresh={reload}
      />
    </>
  );
}

export default function SmtpMessageDetailPage() {
  return (
    <Suspense>
      <SmtpMessageContent />
    </Suspense>
  );
}
