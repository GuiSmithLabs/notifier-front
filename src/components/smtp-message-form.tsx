"use client";

import { Suspense, useMemo, useState } from "react";
import type { FormEvent } from "react";
import NextLink from "next/link";
import { useSearchParams } from "next/navigation";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useProjects } from "@/hooks/use-projects";
import { useSaveSmtpMessage } from "@/hooks/use-save-smtp-message";
import { useSmtpConfigurations } from "@/hooks/use-smtp-configurations";
import { isEmptyEmailHtml } from "@/lib/email-content";
import { ROUTES } from "@/lib/routes";
import { EmailEditor } from "./email-editor";
import { ProjectSelect } from "./project-select";

function SmtpMessageFormContent() {
  const { t } = useTranslation();
  const { save, saving, failed } = useSaveSmtpMessage();
  const { projects, loading: loadingProjects } = useProjects();
  const { configurations } = useSmtpConfigurations();
  const [projectId, setProjectId] = useState(useSearchParams().get("projectId") ?? "");
  const [configurationId, setConfigurationId] = useState("");
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [html, setHtml] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  // Só configurações ativas do projeto escolhido podem enviar
  const projectConfigurations = useMemo(
    () => configurations.filter((c) => c.projectId === projectId && c.active),
    [configurations, projectId],
  );

  const emptyContent = isEmptyEmailHtml(html);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (emptyContent) return;
    void save({
      projectId,
      configurationId,
      recipient,
      subject,
      html,
      // O campo datetime-local vem sem fuso: interpreta no fuso do navegador e envia em ISO
      ...(scheduledAt && { scheduledAt: new Date(scheduledAt).toISOString() }),
    });
  };

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2, sm: 3 }, maxWidth: 720 }}>
      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("smtpMessages.errors.genericError")}
        </Alert>
      )}
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <Button type="submit" variant="contained" disabled={saving || !projectId || emptyContent}>
          {saving ? t("smtpMessages.form.sending") : t("smtpMessages.form.send")}
        </Button>
        <Button
          component={NextLink}
          href={ROUTES.smtpMessages(projectId || undefined)}
          color="inherit"
          disabled={saving}
        >
          {t("common.cancel")}
        </Button>
      </Box>
      <ProjectSelect
        projects={projects}
        value={projectId}
        onChange={(id) => {
          setProjectId(id);
          setConfigurationId("");
        }}
        loading={loadingProjects}
        required
      />
      <TextField
        select
        label={t("smtpMessages.form.configuration")}
        value={configurationId}
        onChange={(event) => setConfigurationId(event.target.value)}
        disabled={!projectId}
        helperText={
          projectId && projectConfigurations.length === 0
            ? t("smtpMessages.form.noConfigurations")
            : undefined
        }
        required
        fullWidth
        margin="normal"
      >
        {projectConfigurations.map((configuration) => (
          <MenuItem key={configuration.id} value={configuration.id}>
            {configuration.name}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label={t("smtpMessages.form.recipient")}
        type="email"
        value={recipient}
        onChange={(event) => setRecipient(event.target.value)}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label={t("smtpMessages.form.subject")}
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
        slotProps={{ htmlInput: { maxLength: 255 } }}
        required
        fullWidth
        margin="normal"
      />
      <EmailEditor value={html} onChange={setHtml} />
      {emptyContent && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {t("smtpMessages.form.emptyContent")}
        </Typography>
      )}
      <TextField
        label={t("smtpMessages.form.scheduledAt")}
        type="datetime-local"
        value={scheduledAt}
        onChange={(event) => setScheduledAt(event.target.value)}
        helperText={t("smtpMessages.form.scheduledAtHelp")}
        slotProps={{ inputLabel: { shrink: true } }}
        fullWidth
        margin="normal"
      />
    </Paper>
  );
}

export function SmtpMessageForm() {
  return (
    <Suspense>
      <SmtpMessageFormContent />
    </Suspense>
  );
}
