"use client";

import { useState } from "react";
import type { ComponentProps, FormEvent } from "react";
import NextLink from "next/link";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Paper from "@mui/material/Paper";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import { useTranslation } from "react-i18next";
import type { SmtpConfiguration } from "@/clients/smtp-configuration-client";
import { useConnectionTests } from "@/hooks/use-connection-tests";
import { useProjects } from "@/hooks/use-projects";
import { useSaveSmtpConfiguration } from "@/hooks/use-save-smtp-configuration";
import { useVerifySmtpConfiguration } from "@/hooks/use-verify-smtp-configuration";
import { toConnectionStatus } from "@/lib/connection-status";
import { ROUTES } from "@/lib/routes";
import { ConnectionStatusChip } from "./connection-status-chip";
import { ConnectionTestHistory } from "./connection-test-history";
import { ProjectSelect } from "./project-select";

// Mesmo formulário para criar (sem `configuration`) e editar (com `configuration`)
export function SmtpConfigurationForm({ configuration }: { configuration?: SmtpConfiguration }) {
  const { t } = useTranslation();
  const editing = configuration !== undefined;
  const { save, saving, error } = useSaveSmtpConfiguration(configuration?.id);
  const { projects, loading: loadingProjects } = useProjects();
  const { state, verify } = useVerifySmtpConfiguration(configuration?.id ?? "");
  const tests = useConnectionTests(configuration?.id);
  const [projectId, setProjectId] = useState(configuration?.projectId ?? "");
  const [name, setName] = useState(configuration?.name ?? "");
  const [description, setDescription] = useState(configuration?.description ?? "");
  const [fromName, setFromName] = useState(configuration?.fromName ?? "");
  const [fromEmail, setFromEmail] = useState(configuration?.fromEmail ?? "");
  const [host, setHost] = useState(configuration?.host ?? "");
  const [port, setPort] = useState(configuration?.port ?? "587");
  const [username, setUsername] = useState(configuration?.username ?? "");
  const [password, setPassword] = useState("");
  const [active, setActive] = useState(configuration?.active ?? true);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const fields = { name, description, fromName, fromEmail, host, port, username };
    if (editing) {
      // Senha em branco = manter a atual
      void save({ ...fields, active, ...(password && { password }) });
    } else {
      void save({ ...fields, projectId, password });
    }
  };

  const text = (
    key: string,
    value: string,
    setValue: (value: string) => void,
    extra: Partial<ComponentProps<typeof TextField>> = {},
  ) => (
    <TextField
      label={t(`smtpConfigurations.form.${key}`)}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      required
      fullWidth
      margin="normal"
      {...extra}
    />
  );

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2, sm: 3 }, maxWidth: 620 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("smtpConfigurations.errors.genericError")}
        </Alert>
      )}
      <ProjectSelect
        projects={projects}
        value={projectId}
        onChange={setProjectId}
        loading={loadingProjects}
        disabled={editing}
        required
      />
      {text("name", name, setName, { slotProps: { htmlInput: { maxLength: 100 } } })}
      {text("description", description, setDescription, { multiline: true, minRows: 2 })}
      {text("fromName", fromName, setFromName)}
      {text("fromEmail", fromEmail, setFromEmail, { type: "email" })}
      {text("host", host, setHost)}
      {text("port", port, setPort, {
        slotProps: { htmlInput: { inputMode: "numeric", pattern: "[0-9]*" } },
      })}
      {text("username", username, setUsername, { autoComplete: "off" })}
      {text("password", password, setPassword, {
        type: "password",
        autoComplete: "new-password",
        required: !editing,
        helperText: editing ? t("smtpConfigurations.form.passwordHelp") : undefined,
      })}
      {editing && (
        <FormControlLabel
          control={
            <Switch checked={active} onChange={(event) => setActive(event.target.checked)} />
          }
          label={t("smtpConfigurations.form.active")}
          sx={{ mt: 1 }}
        />
      )}
      <Box sx={{ display: "flex", gap: 1.5, mt: 2, flexWrap: "wrap" }}>
        <Button type="submit" variant="contained" disabled={saving || (!editing && !projectId)}>
          {saving ? t("common.saving") : t("common.save")}
        </Button>
        <Button
          component={NextLink}
          href={ROUTES.smtpConfigurations}
          color="inherit"
          disabled={saving}
        >
          {t("common.cancel")}
        </Button>
      </Box>
      {editing && (
        <Box sx={{ mt: 3, display: "flex", gap: 1.5, alignItems: "center", flexWrap: "wrap" }}>
          {/* Testa o que está salvo, não o que está digitado */}
          <Button
            variant="outlined"
            onClick={() => void verify().then(tests.reload)}
            disabled={state.status === "verifying"}
          >
            {state.status === "verifying"
              ? t("smtpConfigurations.verify.verifying")
              : t("smtpConfigurations.verify.button")}
          </Button>
          {!tests.loading && !tests.failed && (
            <ConnectionStatusChip
              status={toConnectionStatus(configuration.updatedAt, tests.items[0] ?? null)}
            />
          )}
        </Box>
      )}
      {state.status === "ok" && (
        <Alert severity="success" sx={{ mt: 2 }}>
          {t("smtpConfigurations.verify.ok")}
        </Alert>
      )}
      {state.status === "failed" && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {state.error.kind === "verification"
            ? t("smtpConfigurations.verify.failed", { detail: state.error.detail })
            : t("smtpConfigurations.errors.genericError")}
        </Alert>
      )}
      {editing && (
        <ConnectionTestHistory tests={tests.items} loading={tests.loading} failed={tests.failed} />
      )}
    </Paper>
  );
}
