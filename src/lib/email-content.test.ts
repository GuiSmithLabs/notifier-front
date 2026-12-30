import { fromEmailHtml, isEmptyEmailHtml, toEmailHtml } from "./email-content";

describe("isEmptyEmailHtml", () => {
  it.each([
    "",
    "   ",
    "<p></p>",
    "<p><br></p><p>&nbsp;&#8203;</p>",
    "<ul><li><p></p></li></ul><hr>",
    "<!-- note --><style>p { color: red; }</style><p> </p>",
    '<img src="">',
    '<img alt=" src=x">',
    '<p title="a > b"></p>',
  ])("treats %j as empty", (html) => {
    expect(isEmptyEmailHtml(html)).toBe(true);
  });

  it.each([
    "<p>Hi</p>",
    "plain text",
    '<p><img src="https://x.com/a.png"></p>',
    "<img alt='x' src=https://x.com/a.png>",
    "<p>a &lt; b</p>",
    '<img alt="a > b" src="https://x.com/a.png">',
  ])("treats %j as content", (html) => {
    expect(isEmptyEmailHtml(html)).toBe(false);
  });
});

describe("toEmailHtml", () => {
  it("keeps blank lines visible and drops the trailing ones", () => {
    expect(toEmailHtml("<p>a</p><p></p><p>b</p><p></p><p></p>")).toBe(
      "<p>a</p><p><br></p><p>b</p>",
    );
  });

  it("returns an empty string for an empty document", () => {
    expect(toEmailHtml("<p></p>")).toBe("");
  });
});

describe("fromEmailHtml", () => {
  it("turns blank lines back into empty paragraphs", () => {
    expect(fromEmailHtml("<p>a</p><p><br></p><p><br/>b</p>")).toBe("<p>a</p><p></p><p><br/>b</p>");
  });
});
