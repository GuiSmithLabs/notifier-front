"use client";

import { useState, type ReactNode } from "react";
import NextLink from "next/link";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { SmtpMessage, SmtpMessageAttempt } from "@/clients/smtp-message-client";
import { useDateTimeFormat } from "@/hooks/use-date-time-format";
import { useDeleteSmtpMessage } from "@/hooks/use-delete-smtp-message";
import { useSmtpConfiguration } from "@/hooks/use-smtp-configuration";
import { ROUTES } from "@/lib/routes";
import { ConfirmDialog } from "./confirm-dialog";
import { RefreshButton } from "./refresh-button";
import { SmtpMessageStatusChip } from "./smtp-message-status-chip";

interface SmtpMessageDetailProps {
  message: SmtpMessage;
  attempts: SmtpMessageAttempt[];
  attemptsFailed: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}

export function SmtpMessageDetail({
  message,
  attempts,
  attemptsFailed,
  refreshing,
  onRefresh,
}: SmtpMessageDetailProps) {
  const { t } = useTranslation();
  const dateTime = useDateTimeFormat();
  // A mensagem só guarda a configuração; é ela que diz de qual projeto a mensagem é
  const { configuration, state: configurationState } = useSmtpConfiguration(
    message.configurationId,
  );
  const { remove, deleting, failed } = useDeleteSmtpMessage(message.id, configuration?.projectId);
  const [confirming, setConfirming] = useState(false);

  const fields: [string, ReactNode][] = [
    [t("smtpMessages.columns.recipient"), message.recipient],
    [t("smtpMessages.columns.subject"), message.subject],
    [t("smtpMessages.columns.status"), <SmtpMessageStatusChip key="s" status={message.status} />],
    [
      t("smtpMessages.detail.configuration"),
      configuration?.name ?? (configurationState === "loading" ? "…" : "—"),
    ],
    [
      t("smtpMessages.columns.scheduledAt"),
      message.scheduledAt ? dateTime.format(new Date(message.scheduledAt)) : "—",
    ],
    [t("smtpMessages.columns.createdAt"), dateTime.format(new Date(message.createdAt))],
  ];

  return (
    <>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        <Box
          component="dl"
          sx={{
            m: 0,
            display: "grid",
            gridTemplateColumns: "max-content 1fr",
            gap: 1.5,
            columnGap: 3,
          }}
        >
          {fields.map(([label, value]) => (
            <Box key={label} sx={{ display: "contents" }}>
              <Typography component="dt" color="text.secondary">
                {label}
              </Typography>
              <Typography component="dd" sx={{ m: 0, wordBreak: "break-word" }}>
                {value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {t("smtpMessages.detail.content")}
        </Typography>
        {/* sandbox sem permissões: o HTML da mensagem não executa scripts nem acessa o painel */}
        <Box
          component="iframe"
          title={t("smtpMessages.detail.content")}
          sandbox=""
          srcDoc={message.html}
          sx={{
            width: "100%",
            minHeight: 320,
            border: 1,
            borderColor: "divider",
            borderRadius: 1,
            bgcolor: "#fff",
          }}
        />
      </Paper>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1 }}>
          <Typography variant="h6" component="h2">
            {t("smtpMessages.detail.attempts")}
          </Typography>
          <RefreshButton onRefresh={onRefresh} loading={refreshing} />
        </Box>
        {attemptsFailed && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {t("smtpMessages.errors.attemptsFailed")}
          </Alert>
        )}
        {attempts.length === 0 ? (
          !attemptsFailed && (
            <Typography color="text.secondary">{t("smtpMessages.detail.noAttempts")}</Typography>
          )
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>{t("smtpMessages.detail.attemptDate")}</TableCell>
                  <TableCell>{t("smtpMessages.detail.attemptResult")}</TableCell>
                  <TableCell>{t("smtpMessages.detail.attemptError")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attempts.map((attempt) => (
                  <TableRow key={attempt.id}>
                    <TableCell>{dateTime.format(new Date(attempt.createdAt))}</TableCell>
                    <TableCell>
                      {t(
                        attempt.success
                          ? "smtpMessages.detail.success"
                          : "smtpMessages.detail.failure",
                      )}
                    </TableCell>
                    <TableCell sx={{ wordBreak: "break-word" }}>{attempt.error ?? "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("smtpMessages.errors.deleteFailed")}
        </Alert>
      )}
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <Button
          component={NextLink}
          href={ROUTES.smtpMessages(configuration?.projectId)}
          color="inherit"
        >
          {t("common.back")}
        </Button>
        <Button
          color="error"
          variant="outlined"
          onClick={() => setConfirming(true)}
          disabled={deleting}
        >
          {t("smtpMessages.detail.delete")}
        </Button>
      </Box>
      <ConfirmDialog
        open={confirming}
        title={t("smtpMessages.detail.confirmDeleteTitle")}
        message={t("smtpMessages.detail.confirmDeleteMessage")}
        confirmLabel={t("smtpMessages.detail.delete")}
        busy={deleting}
        onConfirm={() => void remove().then(() => setConfirming(false))}
        onClose={() => setConfirming(false)}
      />
    </>
  );
}
