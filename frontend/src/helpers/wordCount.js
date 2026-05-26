/**
 * Word count and reading time helpers for article content.
 * Pure functions with no external dependencies.
 */

/**
 * Strip Markdown syntax and return plain text.
 * Removes: headers (#), bold/italic (* _), links [text](url),
 * images ![alt](url), code blocks ```, inline code `, blockquotes >,
 * horizontal rules ---, and list markers - * 1.
 *
 * @param {string} markdown - Markdown-formatted text
 * @returns {string} Plain text with Markdown syntax removed
 */
export function stripMarkdown(markdown) {
  if (!markdown) return "";

  let text = markdown;

  // Remove fenced code blocks first (to protect code content)
  text = text.replace(/```[\s\S]*?```/g, "");

  // Remove inline code (keep inner text)
  text = text.replace(/`([^`]*)`/g, "$1");

  // Remove images ![alt](url) — keep alt text
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");

  // Remove links [text](url) — keep link text
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");

  // Remove headers
  text = text.replace(/^#{1,6}\s+/gm, "");

  // Remove bold and italic markers (*, **, ***, _, __, ___)
  text = text.replace(/(\*{1,3}|_{1,3})(.*?)\1/g, "$2");

  // Remove blockquotes
  text = text.replace(/^>\s*/gm, "");

  // Remove horizontal rules (---, ***, ___)
  text = text.replace(/^[-*_]{3,}\s*$/gm, "");

  // Remove unordered list markers (- or *)
  text = text.replace(/^\s*[-*]\s+/gm, "");

  // Remove ordered list markers (1. 2. etc.)
  text = text.replace(/^\s*\d+\.\s+/gm, "");

  return text.trim();
}

/**
 * Count words in a plain-text string.
 * Splits by whitespace and filters empty strings.
 * CJK characters are each counted as approximately 1 word.
 *
 * @param {string} text - Plain text to count words in
 * @returns {number} Word count
 */
export function countWords(text) {
  if (!text) return 0;

  // CJK Unified Ideographs and related ranges
  const cjkRegex =
    /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff\u3000-\u303f\uff00-\uffef\u2e80-\u2eff\u31c0-\u31ef\u2f00-\u2fdf]/g;

  const cjkMatches = text.match(cjkRegex);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;

  // Remove CJK characters then count remaining whitespace-delimited words
  const nonCjkText = text.replace(cjkRegex, " ");
  const westernWords = nonCjkText.split(/\s+/).filter((w) => w.length > 0);

  return westernWords.length + cjkCount;
}

/**
 * Estimate reading time in minutes.
 * Uses 200 words per minute as average reading speed.
 * Minimum 1 minute.
 *
 * @param {number} wordCount - Number of words
 * @returns {number} Estimated reading time in minutes (minimum 1)
 */
export function readingTimeMinutes(wordCount) {
  if (!wordCount || wordCount <= 0) return 1;
  return Math.max(1, Math.ceil(wordCount / 200));
}
