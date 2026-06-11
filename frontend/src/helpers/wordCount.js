export default function wordCount(text) {
  if (!text) return { charCount: 0, readMinutes: 0 };

  const stripped = text
    .replace(/[#*_~`>\[\]()!\-|]/g, "")
    .replace(/\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!stripped) return { charCount: 0, readMinutes: 0 };

  const chineseChars = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const withoutChinese = stripped.replace(/[\u4e00-\u9fff]/g, " ");
  const englishWords = withoutChinese
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  const charCount = chineseChars + englishWords;
  const readMinutes = Math.max(
    1,
    Math.ceil(chineseChars / 300 + englishWords / 200),
  );

  return { charCount, readMinutes };
}
