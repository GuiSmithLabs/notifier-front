// Detects what the visual editor would drop from hand-written HTML

// Structural subset of a DOM node, so the comparison does not depend on a browser
export interface MarkupNode {
  nodeType: number;
  nodeName: string;
  textContent: string | null;
  childNodes: ArrayLike<MarkupNode>;
  attributes?: ArrayLike<{ name: string; value: string }>;
}

const ELEMENT_NODE = 1;
const TEXT_NODE = 3;
const COMMENT_NODE = 8;

// Tags the editor rewrites without changing the meaning
const TAG_ALIASES: Record<string, string> = { b: "strong", i: "em", strike: "s", del: "s" };

interface MarkupSummary {
  features: Map<string, number>;
  text: string;
}

function featuresOfElement(element: MarkupNode): string[] {
  const name = element.nodeName.toLowerCase();
  const tag = TAG_ALIASES[name] ?? name;
  const attributes = Array.from(element.attributes ?? []).flatMap((attribute) => {
    if (attribute.name !== "style") return [`${tag} ${attribute.name}=${attribute.value}`];
    return attribute.value
      .split(";")
      .map((declaration) => declaration.replace(/\s+/g, "").toLowerCase())
      .filter(Boolean)
      .map((declaration) => `${tag} style ${declaration}`);
  });
  return [tag, ...attributes];
}

function summarize(root: MarkupNode): MarkupSummary {
  const summary: MarkupSummary = { features: new Map(), text: "" };
  const count = (feature: string) =>
    summary.features.set(feature, (summary.features.get(feature) ?? 0) + 1);

  const visit = (node: MarkupNode) => {
    if (node.nodeType === TEXT_NODE) summary.text += (node.textContent ?? "").replace(/\s+/g, "");
    if (node.nodeType === COMMENT_NODE) count("#comment");
    if (node.nodeType === ELEMENT_NODE) featuresOfElement(node).forEach(count);
    Array.from(node.childNodes).forEach(visit);
  };
  visit(root);
  return summary;
}

// Additions made by the editor are fine; only missing elements, attributes or text count as loss
export function losesMarkup(source: MarkupNode, result: MarkupNode): boolean {
  const before = summarize(source);
  const after = summarize(result);
  if (before.text !== after.text) return true;
  return [...before.features].some(
    ([feature, amount]) => (after.features.get(feature) ?? 0) < amount,
  );
}
