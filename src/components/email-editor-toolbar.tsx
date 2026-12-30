"use client";

import { useState, type ReactNode } from "react";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import ImageIcon from "@mui/icons-material/Image";
import LinkIcon from "@mui/icons-material/Link";
import RedoIcon from "@mui/icons-material/Redo";
import StrikethroughSIcon from "@mui/icons-material/StrikethroughS";
import UndoIcon from "@mui/icons-material/Undo";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { useEditorState, type Editor } from "@tiptap/react";
import { useTranslation } from "react-i18next";
import { HEADING_LEVELS } from "@/lib/email-editor-schema";
import { IMAGE_PROTOCOLS, LINK_PROTOCOLS } from "@/lib/email-url";
import { UrlDialog } from "./url-dialog";

interface ToolbarAction {
  labelKey: string;
  icon: ReactNode;
  run: (editor: Editor) => void;
  isActive?: (editor: Editor) => boolean;
  isDisabled?: (editor: Editor) => boolean;
}

const headingActions: ToolbarAction[] = HEADING_LEVELS.map((level) => ({
  labelKey: `smtpMessages.editor.heading${level}`,
  icon: (
    <Box component="span" sx={{ fontSize: 14, fontWeight: 700, width: 24 }}>
      H{level}
    </Box>
  ),
  run: (editor) => editor.chain().focus().toggleHeading({ level }).run(),
  isActive: (editor) => editor.isActive("heading", { level }),
}));

const ACTIONS: ToolbarAction[] = [
  ...headingActions,
  {
    labelKey: "smtpMessages.editor.bold",
    icon: <FormatBoldIcon />,
    run: (editor) => editor.chain().focus().toggleBold().run(),
    isActive: (editor) => editor.isActive("bold"),
  },
  {
    labelKey: "smtpMessages.editor.italic",
    icon: <FormatItalicIcon />,
    run: (editor) => editor.chain().focus().toggleItalic().run(),
    isActive: (editor) => editor.isActive("italic"),
  },
  {
    labelKey: "smtpMessages.editor.underline",
    icon: <FormatUnderlinedIcon />,
    run: (editor) => editor.chain().focus().toggleUnderline().run(),
    isActive: (editor) => editor.isActive("underline"),
  },
  {
    labelKey: "smtpMessages.editor.strike",
    icon: <StrikethroughSIcon />,
    run: (editor) => editor.chain().focus().toggleStrike().run(),
    isActive: (editor) => editor.isActive("strike"),
  },
  {
    labelKey: "smtpMessages.editor.bulletList",
    icon: <FormatListBulletedIcon />,
    run: (editor) => editor.chain().focus().toggleBulletList().run(),
    isActive: (editor) => editor.isActive("bulletList"),
  },
  {
    labelKey: "smtpMessages.editor.orderedList",
    icon: <FormatListNumberedIcon />,
    run: (editor) => editor.chain().focus().toggleOrderedList().run(),
    isActive: (editor) => editor.isActive("orderedList"),
  },
  {
    labelKey: "smtpMessages.editor.quote",
    icon: <FormatQuoteIcon />,
    run: (editor) => editor.chain().focus().toggleBlockquote().run(),
    isActive: (editor) => editor.isActive("blockquote"),
  },
];

const HISTORY_ACTIONS: ToolbarAction[] = [
  {
    labelKey: "smtpMessages.editor.undo",
    icon: <UndoIcon />,
    run: (editor) => editor.chain().focus().undo().run(),
    isDisabled: (editor) => !editor.can().undo(),
  },
  {
    labelKey: "smtpMessages.editor.redo",
    icon: <RedoIcon />,
    run: (editor) => editor.chain().focus().redo().run(),
    isDisabled: (editor) => !editor.can().redo(),
  },
];

interface ToolbarButtonProps {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}

function ToolbarButton({ label, icon, onClick, active, disabled }: ToolbarButtonProps) {
  return (
    <Tooltip title={label}>
      <span>
        <IconButton
          aria-label={label}
          aria-pressed={active}
          color={active ? "primary" : "default"}
          disabled={disabled}
          onClick={onClick}
          sx={{ bgcolor: active ? "action.selected" : undefined }}
        >
          {icon}
        </IconButton>
      </span>
    </Tooltip>
  );
}

function LinkAndImageButtons({ editor }: { editor: Editor }) {
  const { t } = useTranslation();
  const [dialog, setDialog] = useState<"link" | "image" | null>(null);
  const linkUrl = useEditorState({
    editor,
    selector: ({ editor: current }) => current.getAttributes("link").href as string | undefined,
  });

  const closeDialog = () => {
    setDialog(null);
    editor.commands.focus();
  };

  const applyLink = (href: string) => {
    const chain = editor.chain().focus();
    // Without a selection there is nothing to turn into a link: insert the address itself
    if (editor.state.selection.empty && !linkUrl) {
      chain.insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] });
    } else {
      chain.extendMarkRange("link").setLink({ href });
    }
    chain.run();
    setDialog(null);
  };

  const removeLink = () => {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setDialog(null);
  };

  return (
    <>
      <ToolbarButton
        label={t("smtpMessages.editor.link")}
        icon={<LinkIcon />}
        active={linkUrl !== undefined}
        onClick={() => setDialog("link")}
      />
      <ToolbarButton
        label={t("smtpMessages.editor.image")}
        icon={<ImageIcon />}
        onClick={() => setDialog("image")}
      />
      {dialog === "link" && (
        <UrlDialog
          title={t("smtpMessages.editor.link")}
          allowedProtocols={LINK_PROTOCOLS}
          initialUrl={linkUrl}
          onSubmit={applyLink}
          onRemove={linkUrl ? removeLink : undefined}
          onClose={closeDialog}
        />
      )}
      {dialog === "image" && (
        <UrlDialog
          title={t("smtpMessages.editor.image")}
          allowedProtocols={IMAGE_PROTOCOLS}
          textLabel={t("smtpMessages.editor.imageAlt")}
          onSubmit={(src, alt) => {
            editor.chain().focus().setImage({ src, alt }).run();
            setDialog(null);
          }}
          onClose={closeDialog}
        />
      )}
    </>
  );
}

export function EmailEditorToolbar({ editor }: { editor: Editor }) {
  const { t } = useTranslation();
  // The editor does not re-render React on every change; subscribe to what the buttons show
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) =>
      Object.fromEntries(
        [...ACTIONS, ...HISTORY_ACTIONS].map((action) => [
          action.labelKey,
          {
            active: action.isActive?.(current),
            disabled: action.isDisabled?.(current) ?? false,
          },
        ]),
      ),
  });

  const renderAction = (action: ToolbarAction) => (
    <ToolbarButton
      key={action.labelKey}
      label={t(action.labelKey)}
      icon={action.icon}
      active={state[action.labelKey].active}
      disabled={state[action.labelKey].disabled}
      onClick={() => action.run(editor)}
    />
  );

  return (
    <Box
      role="toolbar"
      aria-label={t("smtpMessages.editor.toolbar")}
      sx={{ display: "flex", flexWrap: "wrap", borderBottom: 1, borderColor: "divider", p: 0.5 }}
    >
      {ACTIONS.map(renderAction)}
      <LinkAndImageButtons editor={editor} />
      {HISTORY_ACTIONS.map(renderAction)}
    </Box>
  );
}
