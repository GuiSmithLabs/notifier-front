"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import NextLink from "next/link";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Paper from "@mui/material/Paper";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import { useTranslation } from "react-i18next";
import type { Project } from "@/clients/project-client";
import { useSaveProject } from "@/hooks/use-save-project";
import { ROUTES } from "@/lib/routes";

// Mesmo formulário para criar (sem `project`) e editar (com `project`)
export function ProjectForm({ project }: { project?: Project }) {
  const { t } = useTranslation();
  const { save, saving, failed } = useSaveProject(project?.id);
  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [active, setActive] = useState(project?.active ?? true);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    // Descrição vazia vira null para limpar o campo no banco
    void save({ name, description: description.trim() || null, active });
  };

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2, sm: 3 }, maxWidth: 520 }}>
      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("projects.errors.genericError")}
        </Alert>
      )}
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? t("projects.form.saving") : t("projects.form.save")}
        </Button>
        <Button component={NextLink} href={ROUTES.projects} color="inherit" disabled={saving}>
          {t("projects.form.cancel")}
        </Button>
      </Box>
      <FormControlLabel
        control={<Switch checked={active} onChange={(event) => setActive(event.target.checked)} />}
        label={t("projects.form.active")}
        sx={{ display: "flex", mt: 1.5 }}
      />
      <TextField
        label={t("projects.form.name")}
        value={name}
        onChange={(event) => setName(event.target.value)}
        slotProps={{ htmlInput: { maxLength: 100 } }}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label={t("projects.form.description")}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        slotProps={{ htmlInput: { maxLength: 500 } }}
        multiline
        minRows={3}
        fullWidth
        margin="normal"
      />
    </Paper>
  );
}
