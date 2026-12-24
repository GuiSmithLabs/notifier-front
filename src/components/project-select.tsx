"use client";

import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { useTranslation } from "react-i18next";
import type { Project } from "@/clients/project-client";

interface ProjectSelectProps {
  projects: Project[];
  value: string;
  onChange: (projectId: string) => void;
  loading?: boolean;
  disabled?: boolean;
  required?: boolean;
}

export function ProjectSelect({
  projects,
  value,
  onChange,
  loading = false,
  disabled = false,
  required = false,
}: ProjectSelectProps) {
  const { t } = useTranslation();
  // Valor que ainda não está na lista (carregando) não pode ser passado ao select
  const known = projects.some((project) => project.id === value);

  return (
    <TextField
      select
      label={t("common.project")}
      value={known ? value : ""}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled || loading}
      required={required}
      fullWidth
      margin="normal"
    >
      {projects.map((project) => (
        <MenuItem key={project.id} value={project.id}>
          {project.name}
        </MenuItem>
      ))}
    </TextField>
  );
}
