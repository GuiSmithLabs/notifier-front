import { generateJSON } from "@tiptap/core";
import { isLossyInVisualEditor } from "./email-editor-schema";
import type { MarkupNode } from "./email-markup-loss";

// The real conversion needs a browser DOM: it is replaced at the library boundary
jest.mock("@tiptap/core", () => ({ generateJSON: jest.fn(), generateHTML: jest.fn() }));
jest.mock("@tiptap/starter-kit", () => ({ configure: jest.fn() }));
jest.mock("@tiptap/extension-image", () => ({ configure: jest.fn() }));

const generateHtmlMock = jest.requireMock<{ generateHTML: jest.Mock }>("@tiptap/core").generateHTML;

// Stands for a parsed document whose only content is the given text
const textNode = (content: string): MarkupNode => ({
  nodeType: 3,
  nodeName: "#text",
  textContent: content,
  childNodes: [],
});

beforeAll(() => {
  global.DOMParser = class {
    parseFromString(html: string) {
      return { documentElement: textNode(html) };
    }
  } as unknown as typeof DOMParser;
});

describe("isLossyInVisualEditor", () => {
  it("is false when the editor keeps the content", () => {
    generateHtmlMock.mockReturnValue("kept");
    expect(isLossyInVisualEditor("kept")).toBe(false);
  });

  it("is true when the editor drops content", () => {
    generateHtmlMock.mockReturnValue("ke");
    expect(isLossyInVisualEditor("kept")).toBe(true);
  });

  it("gives the editor the blank lines as empty paragraphs", () => {
    generateHtmlMock.mockReturnValue("<p></p>");
    expect(isLossyInVisualEditor("<p><br></p>")).toBe(false);
    expect(generateJSON).toHaveBeenLastCalledWith("<p></p>", expect.anything());
  });
});
