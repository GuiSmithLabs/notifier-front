"use client";

import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Switch from "@mui/material/Switch";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { Token } from "@/clients/token-client";
import { useDateTimeFormat } from "@/hooks/use-date-time-format";
import { useProjectTokens } from "@/hooks/use-project-tokens";
import { ConfirmDialog } from "./confirm-dialog";
import { RefreshButton } from "./refresh-button";

// Tokens de projeto: credenciais que o sistema do cliente usa para enviar mensagens pela API
export function ProjectTokens({ projectId }: { projectId: string }) {
  const { t } = useTranslation();
  const dateTime = useDateTimeFormat();
  const tokens = useProjectTokens(projectId);
  const [toDelete, setToDelete] = useState<Token | null>(null);

  return (
    <Paper sx={{ p: { xs: 2, sm: 3 }, mt: 3 }}>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", gap: 2, flexWrap: "wrap", mb: 1 }}
      >
        <Typography variant="h6" component="h2">
          {t("tokens.title")}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <RefreshButton onRefresh={tokens.refresh} loading={tokens.loading || tokens.refreshing} />
          <Button
            variant="contained"
            size="small"
            startIcon={<AddIcon />}
            onClick={() => void tokens.create()}
            disabled={tokens.busy}
          >
            {t("tokens.generate")}
          </Button>
        </Box>
      </Box>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {t("tokens.description")}
      </Typography>
      {(tokens.failed || tokens.actionFailed) && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {t(tokens.failed ? "tokens.loadFailed" : "tokens.actionFailed")}
        </Alert>
      )}
      {!tokens.loading && !tokens.failed && tokens.tokens.length === 0 ? (
        <Typography color="text.secondary">{t("tokens.empty")}</Typography>
      ) : (
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>{t("tokens.columns.id")}</TableCell>
                <TableCell>{t("tokens.columns.active")}</TableCell>
                <TableCell>{t("tokens.columns.createdAt")}</TableCell>
                <TableCell>{t("tokens.columns.lastUsedAt")}</TableCell>
                <TableCell align="right">{t("tokens.columns.actions")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tokens.tokens.map((token) => (
                <TableRow key={token.id}>
                  <TableCell sx={{ fontFamily: "monospace" }}>{token.id.slice(0, 8)}</TableCell>
                  <TableCell>
                    <Switch
                      size="small"
                      checked={token.active}
                      disabled={tokens.busy}
                      onChange={() => void tokens.toggle(token)}
                      slotProps={{ input: { "aria-label": t("tokens.columns.active") } }}
                    />
                  </TableCell>
                  <TableCell>{dateTime.format(new Date(token.createdAt))}</TableCell>
                  <TableCell>
                    {token.lastUsedAt
                      ? dateTime.format(new Date(token.lastUsedAt))
                      : t("tokens.never")}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      aria-label={t("tokens.delete")}
                      disabled={tokens.busy}
                      onClick={() => setToDelete(token)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title={t("tokens.confirmDeleteTitle")}
        message={t("tokens.confirmDeleteMessage")}
        confirmLabel={t("tokens.delete")}
        busy={tokens.busy}
        onConfirm={() => {
          if (toDelete) void tokens.remove(toDelete).then(() => setToDelete(null));
        }}
        onClose={() => setToDelete(null)}
      />

      <Dialog
        open={tokens.created !== null}
        // O token não pode ser exibido de novo: só fecha pelo botão, nunca por clique fora ou Esc
        onClose={(_event, reason) => {
          if (reason === "escapeKeyDown" || reason === "backdropClick") return;
          tokens.dismissCreated();
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("tokens.createdTitle")}</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            {t("tokens.createdWarning")}
          </Alert>
          <TextField
            value={tokens.created?.token ?? ""}
            fullWidth
            slotProps={{
              input: {
                readOnly: true,
                sx: { fontFamily: "monospace" },
                endAdornment: (
                  <IconButton
                    aria-label={t("tokens.copy")}
                    // Sem contexto seguro ou sem permissão a cópia falha; o token continua selecionável no campo
                    onClick={() =>
                      navigator.clipboard
                        .writeText(tokens.created?.token ?? "")
                        .catch(() => undefined)
                    }
                  >
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                ),
              },
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={tokens.dismissCreated} variant="contained">
            {t("tokens.createdDone")}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
