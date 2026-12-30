// What the visual editor can represent, and the conversion checks that depend on it
import { generateHTML, generateJSON } from "@tiptap/core";
import Image from "@tiptap/extension-image";
import StarterKit from "@tiptap/starter-kit";
import { fromEmailHtml } from "./email-content";
import { losesMarkup } from "./email-markup-loss";

export const HEADING_LEVELS = [1, 2, 3] as const;

export const EMAIL_EDITOR_EXTENSIONS = [
  StarterKit.configure({
    heading: { levels: [...HEADING_LEVELS] },
    link: { openOnClick: false, defaultProtocol: "https" },
  }),
  // Inline, so that an image can be wrapped in a link
  Image.configure({
    inline: true,
    HTMLAttributes: { style: "max-width:100%;height:auto" },
  }),
];

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html").documentElement;

// Browser only: whether opening this HTML in the visual editor would drop part of it
export function isLossyInVisualEditor(html: string): boolean {
  const source = fromEmailHtml(html);
  const result = generateHTML(
    generateJSON(source, EMAIL_EDITOR_EXTENSIONS),
    EMAIL_EDITOR_EXTENSIONS,
  );
  return losesMarkup(parse(source), parse(result));
}
