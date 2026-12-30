"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { EditorContent, useEditor } from "@tiptap/react";
import { useTranslation } from "react-i18next";
import { fromEmailHtml, toEmailHtml } from "@/lib/email-content";
import { EMAIL_EDITOR_EXTENSIONS, isLossyInVisualEditor } from "@/lib/email-editor-schema";
import { ConfirmDialog } from "./confirm-dialog";
import { EmailEditorToolbar } from "./email-editor-toolbar";
import { HtmlPreview } from "./html-preview";

const MODES = ["visual", "html", "preview"] as const;
type Mode = (typeof MODES)[number];

interface EmailEditorProps {
  // HTML that will be sent
  value: string;
  onChange: (html: string) => void;
}

export function EmailEditor({ value, onChange }: EmailEditorProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>("visual");
  const [confirmingLoss, setConfirmingLoss] = useState(false);
  const label = t("smtpMessages.form.content");
  const editor = useEditor({
    extensions: EMAIL_EDITOR_EXTENSIONS,
    // Required by the static prerender
    immediatelyRender: false,
    editorProps: { attributes: { role: "textbox", "aria-label": label, "aria-multiline": "true" } },
    onUpdate: ({ editor: current }) => onChange(toEmailHtml(current.getHTML())),
  });

  const openVisual = () => {
    setConfirmingLoss(false);
    setMode("visual");
    // Unchanged HTML: keep the document, cursor and undo history
    if (!editor || value === toEmailHtml(editor.getHTML())) return;
    editor.commands.setContent(fromEmailHtml(value), { emitUpdate: false });
    // What is sent must match what the visual editor shows
    onChange(toEmailHtml(editor.getHTML()));
  };

  const changeMode = (next: Mode | null) => {
    if (!next || next === mode) return;
    if (next !== "visual") setMode(next);
    else if (editor && value !== toEmailHtml(editor.getHTML()) && isLossyInVisualEditor(value))
      setConfirmingLoss(true);
    else openVisual();
  };

  return (
    <Box sx={{ mt: 2, mb: 1 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
          mb: 1,
        }}
      >
        <Typography color="text.secondary">{label}</Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          aria-label={label}
          value={mode}
          onChange={(_, next: Mode | null) => changeMode(next)}
        >
          {MODES.map((option) => (
            <ToggleButton key={option} value={option}>
              {t(`smtpMessages.editor.modes.${option}`)}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {mode === "visual" && editor && (
        <Box sx={{ border: 1, borderColor: "divider", borderRadius: 1, overflow: "hidden" }}>
          <EmailEditorToolbar editor={editor} />
          <Box
            component={EditorContent}
            editor={editor}
            sx={{
              bgcolor: "#fff",
              color: "#000",
              colorScheme: "light",
              "& .ProseMirror": { minHeight: 240, px: 2, py: 0.5, wordBreak: "break-word" },
              "& .ProseMirror:focus-visible": { outline: "2px solid", outlineOffset: -2 },
              "& img": { maxWidth: "100%", height: "auto" },
              "& img.ProseMirror-selectednode": { outline: "2px solid #4c8dff" },
            }}
          />
        </Box>
      )}
      {mode === "html" && (
        <TextField
          label={t("smtpMessages.editor.htmlSource")}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          slotProps={{ htmlInput: { style: { fontFamily: "monospace" } } }}
          multiline
          minRows={10}
          fullWidth
        />
      )}
      {mode === "preview" && (
        <HtmlPreview title={t("smtpMessages.editor.modes.preview")} html={value} />
      )}

      <ConfirmDialog
        open={confirmingLoss}
        title={t("smtpMessages.editor.lossTitle")}
        message={t("smtpMessages.editor.lossMessage")}
        confirmLabel={t("smtpMessages.editor.lossConfirm")}
        onConfirm={openVisual}
        onClose={() => setConfirmingLoss(false)}
      />
    </Box>
  );
}
