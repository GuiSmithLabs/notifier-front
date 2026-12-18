"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import NextLink from "next/link";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import { useTranslation } from "react-i18next";
import type { User } from "@/clients/user-client";
import { useSaveUser } from "@/hooks/use-save-user";
import { ROUTES } from "@/lib/routes";

// Mesmo formulário para criar (sem `user`) e editar (com `user`)
export function UserForm({ user }: { user?: User }) {
  const { t } = useTranslation();
  const { save, saving, error } = useSaveUser(user?.id);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    // Na edição a senha só é enviada se preenchida
    void save({ name, email, ...(password ? { password } : {}) });
  };

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2, sm: 3 }, maxWidth: 520 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t(`users.errors.${error}`)}
        </Alert>
      )}
      <TextField
        label={t("users.form.name")}
        value={name}
        onChange={(event) => setName(event.target.value)}
        slotProps={{ htmlInput: { minLength: 2, maxLength: 255 } }}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label={t("users.form.email")}
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        fullWidth
        margin="normal"
      />
      <TextField
        label={t("users.form.password")}
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        helperText={user ? t("users.form.passwordHelpEdit") : t("users.form.passwordHelpNew")}
        slotProps={{ htmlInput: { minLength: 6 } }}
        autoComplete="new-password"
        required={!user}
        fullWidth
        margin="normal"
      />
      <Box sx={{ display: "flex", gap: 1.5, mt: 2, flexWrap: "wrap" }}>
        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? t("users.form.saving") : t("users.form.save")}
        </Button>
        <Button component={NextLink} href={ROUTES.users} color="inherit" disabled={saving}>
          {t("users.form.cancel")}
        </Button>
      </Box>
    </Paper>
  );
}
