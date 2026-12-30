import { IMAGE_PROTOCOLS, LINK_PROTOCOLS, normalizeUrl } from "./email-url";

describe("normalizeUrl", () => {
  it.each([
    ["https://example.com/a?b=1", "https://example.com/a?b=1"],
    ["  example.com/page ", "https://example.com/page"],
    ["http://localhost/a.png", "http://localhost/a.png"],
    ["someone@example.com", "mailto:someone@example.com"],
    ["mailto:someone@example.com?subject=Hi", "mailto:someone@example.com?subject=Hi"],
  ])("accepts %j as a link", (input, expected) => {
    expect(normalizeUrl(input, LINK_PROTOCOLS)).toBe(expected);
  });

  it.each([
    "",
    "word",
    "two words.com",
    "/relative/path",
    "//example.com",
    "javascript:alert(1)",
    "data:text/html,x",
    "mailto:nobody",
    "https://",
  ])("rejects %j", (input) => {
    expect(normalizeUrl(input, LINK_PROTOCOLS)).toBeNull();
  });

  it("only accepts web addresses for images", () => {
    expect(normalizeUrl("someone@example.com", IMAGE_PROTOCOLS)).toBeNull();
    expect(normalizeUrl("example.com/a.png", IMAGE_PROTOCOLS)).toBe("https://example.com/a.png");
  });
});
