export default function calcWordCount(text) {
  if (!text) return { chars: 0, minutes: 0 };
  const stripped = text.replace(/[#*_`~>\[\]()!|\\\-]/g, '').replace(/\n+/g, ' ').trim();
  const chineseChars = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const englishWords = stripped.replace(/[\u4e00-\u9fff]/g, ' ').split(/\s+/).filter(Boolean).length;
  const totalChars = chineseChars + englishWords;
  const minutes = Math.max(1, Math.ceil(totalChars / 300));
  return { chars: totalChars, minutes };
}
