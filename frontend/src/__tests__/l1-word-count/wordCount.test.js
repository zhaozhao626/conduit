import wordCount from "../../helpers/wordCount";

it("should count plain article words", () => {
  expect(wordCount("One small article body")).toBe(4);
});

it("should ignore common markdown markup", () => {
  expect(wordCount("# Title\n\nThis is **bold** [linked text](https://example.com).")).toBe(6);
});

it("should ignore code snippets", () => {
  expect(wordCount("Use `npm test` before release.\n\n```js\nconst ignored = true;\n```")).toBe(3);
});
