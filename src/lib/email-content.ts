// Pure helpers for the HTML of an e-mail body

const INVISIBLE_BLOCKS = /<!--[\s\S]*?-->|<(style|script|title|template)\b[\s\S]*?<\/\1\s*>/gi;
// Quoted attribute values may contain ">"
const TAG = /<\/?[a-z!](?:[^<>"']|"[^"]*"|'[^']*')*>/gi;
const IMAGE_SOURCE =
  /^<img\b(?:[^"']|"[^"]*"|'[^']*')*?\ssrc\s*=\s*(?:"\s*[^"\s]|'\s*[^'\s]|[^\s"'>])/i;
const BLANK_CHARACTERS =
  /&(?:nbsp|zwnj|zwj|#160|#xa0|#8203|#x200b);|[\s\u200b\u200c\u200d\ufeff]/gi;

export function isEmptyEmailHtml(html: string): boolean {
  const visible = html.replace(INVISIBLE_BLOCKS, "");
  if (visible.match(TAG)?.some((tag) => IMAGE_SOURCE.test(tag))) return false;
  return visible.replace(TAG, "").replace(BLANK_CHARACTERS, "") === "";
}

// E-mail clients collapse empty paragraphs, so blank lines typed in the editor need a <br>.
// Trailing blank lines are dropped.
export function toEmailHtml(editorHtml: string): string {
  return editorHtml.replace(/(?:<p><\/p>)+$/, "").replaceAll("<p></p>", "<p><br></p>");
}

// Inverse of toEmailHtml: otherwise the editor would read the <br> as a second line
export function fromEmailHtml(emailHtml: string): string {
  return emailHtml.replace(/<p><br\s*\/?><\/p>/gi, "<p></p>");
}
