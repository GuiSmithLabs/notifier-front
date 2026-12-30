"use client";

import { useState, type KeyboardEvent } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { useTranslation } from "react-i18next";
import { normalizeUrl } from "@/lib/email-url";

interface UrlDialogProps {
  title: string;
  allowedProtocols: string[];
  initialUrl?: string;
  // Label of the optional second field (e.g. the image description)
  textLabel?: string;
  onSubmit: (url: string, text: string) => void;
  onRemove?: () => void;
  onClose: () => void;
}

// Mounted only while open, so the fields always start from the initial values
export function UrlDialog({
  title,
  allowedProtocols,
  initialUrl = "",
  textLabel,
  onSubmit,
  onRemove,
  onClose,
}: UrlDialogProps) {
  const { t } = useTranslation();
  const [url, setUrl] = useState(initialUrl);
  const [text, setText] = useState("");
  const [invalid, setInvalid] = useState(false);

  // No <form> here: React bubbles a portal submit to the message form and would send it
  const submit = () => {
    const normalized = normalizeUrl(url, allowedProtocols);
    if (normalized) onSubmit(normalized, text.trim());
    else setInvalid(true);
  };
  const submitOnEnter = (event: KeyboardEvent) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    submit();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs" disableRestoreFocus>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <TextField
          label={t("smtpMessages.editor.url")}
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            setInvalid(false);
          }}
          onKeyDown={submitOnEnter}
          error={invalid}
          helperText={invalid ? t("smtpMessages.editor.invalidUrl") : undefined}
          autoFocus
          fullWidth
          margin="dense"
        />
        {textLabel && (
          <TextField
            label={textLabel}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={submitOnEnter}
            fullWidth
            margin="dense"
          />
        )}
      </DialogContent>
      <DialogActions>
        {onRemove && (
          <Button onClick={onRemove} color="error">
            {t("smtpMessages.editor.removeLink")}
          </Button>
        )}
        <Button onClick={onClose} color="inherit">
          {t("common.cancel")}
        </Button>
        <Button onClick={submit} variant="contained">
          {t("smtpMessages.editor.apply")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
