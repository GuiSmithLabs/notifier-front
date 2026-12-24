"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useDeleteProject } from "@/hooks/use-delete-project";
import { ConfirmDialog } from "./confirm-dialog";

export function ProjectDelete({ projectId }: { projectId: string }) {
  const { t } = useTranslation();
  const { remove, deleting, failed } = useDeleteProject(projectId);
  const [open, setOpen] = useState(false);

  return (
    <Paper sx={{ p: { xs: 2, sm: 3 }, maxWidth: 520, mt: 3 }}>
      <Typography variant="h6" component="h2" gutterBottom>
        {t("projects.delete.title")}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {t("projects.delete.description")}
      </Typography>
      {failed && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t("projects.delete.failed")}
        </Alert>
      )}
      <Button color="error" variant="outlined" onClick={() => setOpen(true)} disabled={deleting}>
        {t("projects.delete.button")}
      </Button>
      <ConfirmDialog
        open={open}
        title={t("projects.delete.confirmTitle")}
        message={t("projects.delete.confirmMessage")}
        confirmLabel={t("projects.delete.button")}
        busy={deleting}
        onConfirm={() => void remove().then(() => setOpen(false))}
        onClose={() => setOpen(false)}
      />
    </Paper>
  );
}
