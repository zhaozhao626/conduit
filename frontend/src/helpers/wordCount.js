/**
 * Calculate word count and estimated reading time from markdown text.
 * - Strips markdown syntax before counting
 * - Counts Chinese characters individually
 * - Counts English words by whitespace splitting
 * - Reading speed: 300 chars/min (Chinese), 200 words/min (English)
 *
 * @param {string} body - Markdown text
 * @returns {{ charCount: number, readMinutes: number }}
 */
function wordCount(body) {
  if (!body || typeof body !== "string") {
    return { charCount: 0, readMinutes: 0 };
  }

  // Strip common markdown syntax
  const stripped = body
    .replace(/```[\s\S]*?```/g, "")       // code blocks
    .replace(/`[^`]*`/g, "")              // inline code
    .replace(/!\[.*?\]\(.*?\)/g, "")      // images
    .replace(/\[([^\]]*)\]\(.*?\)/g, "$1") // links -> keep text
    .replace(/#{1,6}\s*/g, "")            // headings
    .replace(/(\*\*|__)(.*?)\1/g, "$2")   // bold
    .replace(/(\*|_)(.*?)\1/g, "$2")      // italic
    .replace(/~~(.*?)~~/g, "$1")          // strikethrough
    .replace(/>\s*/g, "")                 // blockquotes
    .replace(/[-*+]\s*/g, "")             // list markers
    .replace(/\d+\.\s*/g, "")             // ordered list markers
    .replace(/---/g, "")                  // horizontal rules
    .replace(/\n+/g, " ")                // newlines to spaces
    .trim();

  if (!stripped) {
    return { charCount: 0, readMinutes: 0 };
  }

  // Count Chinese characters
  const chineseChars = (stripped.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || [])
    .length;

  // Remove Chinese characters and count remaining English words
  const englishText = stripped
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ")
    .trim();
  const englishWords = englishText
    ? englishText.split(/\s+/).filter(Boolean).length
    : 0;

  const totalChars = chineseChars + englishWords;

  // Reading time: weighted by language
  let readMinutes;
  if (chineseChars > 0 && englishWords > 0) {
    readMinutes = chineseChars / 300 + englishWords / 200;
  } else if (chineseChars > 0) {
    readMinutes = chineseChars / 300;
  } else {
    readMinutes = englishWords / 200;
  }

  return {
    charCount: totalChars,
    readMinutes: Math.max(1, Math.ceil(readMinutes)),
  };
}

export default wordCount;
