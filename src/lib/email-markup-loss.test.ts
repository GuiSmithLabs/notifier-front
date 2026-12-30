import { losesMarkup, type MarkupNode } from "./email-markup-loss";

const element = (
  name: string,
  children: MarkupNode[] = [],
  attributes: Record<string, string> = {},
): MarkupNode => ({
  nodeType: 1,
  nodeName: name.toUpperCase(),
  textContent: null,
  childNodes: children,
  attributes: Object.entries(attributes).map(([key, value]) => ({ name: key, value })),
});
const leaf = (nodeType: number, content: string): MarkupNode => ({
  nodeType,
  nodeName: "#leaf",
  textContent: content,
  childNodes: [],
});
const text = (content: string) => leaf(3, content);
const comment = (content: string) => leaf(8, content);

describe("losesMarkup", () => {
  it("accepts additions, renamed tags and whitespace differences", () => {
    const source = element("body", [element("b", [text("Hi ")]), text("\n")]);
    const result = element("body", [
      element("p", [element("strong", [text("Hi")], { class: "x" })]),
    ]);
    expect(losesMarkup(source, result)).toBe(false);
  });

  it("detects a removed element", () => {
    const source = element("body", [element("table", [text("a")])]);
    const result = element("body", [element("p", [text("a")])]);
    expect(losesMarkup(source, result)).toBe(true);
  });

  it("detects one of repeated elements being removed", () => {
    const source = element("body", [element("div", [element("div", [text("a")])])]);
    const result = element("body", [element("div", [text("a")])]);
    expect(losesMarkup(source, result)).toBe(true);
  });

  it("detects removed attributes and style declarations", () => {
    const plain = element("body", [element("p")]);
    expect(losesMarkup(element("body", [element("p", [], { class: "a" })]), plain)).toBe(true);
    expect(losesMarkup(element("body", [element("p", [], { style: "color: red" })]), plain)).toBe(
      true,
    );
  });

  it("ignores the formatting of style declarations", () => {
    const source = element("img", [], { style: "max-width: 100%; height: auto;" });
    const result = element("img", [], { style: "max-width:100%;height:auto" });
    expect(losesMarkup(source, result)).toBe(false);
  });

  it("detects removed text and comments", () => {
    const empty = element("body");
    expect(losesMarkup(element("body", [text("a")]), empty)).toBe(true);
    expect(losesMarkup(element("body", [comment("[if mso]")]), empty)).toBe(true);
  });
});
