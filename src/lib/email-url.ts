export const LINK_PROTOCOLS = ["http:", "https:", "mailto:"];
// Images are fetched by the recipient's e-mail client, so only web addresses work
export const IMAGE_PROTOCOLS = ["http:", "https:"];

const SCHEME = /^[a-z][a-z0-9+-]*:/i;
const EMAIL_ADDRESS = /^[^\s@/:]+@[^\s@/]+\.[^\s@/]+$/;

function withScheme(value: string): string {
  if (SCHEME.test(value)) return value;
  return EMAIL_ADDRESS.test(value) ? `mailto:${value}` : `https://${value}`;
}

// Returns the absolute URL to put in the e-mail, or null when the input is not acceptable
export function normalizeUrl(input: string, allowedProtocols: string[]): string | null {
  const value = input.trim();
  if (!value || /\s/.test(value) || value.startsWith("/")) return null;
  const candidate = withScheme(value);
  try {
    const url = new URL(candidate);
    if (!allowedProtocols.includes(url.protocol)) return null;
    if (url.protocol === "mailto:") return EMAIL_ADDRESS.test(url.pathname) ? candidate : null;
    return url.hostname.includes(".") || url.hostname === "localhost" ? candidate : null;
  } catch {
    return null;
  }
}
