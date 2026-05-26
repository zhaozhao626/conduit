export function isHotTag(index) {
  return index < 5;
}

export function getTagClassName(index) {
  return isHotTag(index)
    ? "tag-pill tag-default tag-hot"
    : "tag-pill tag-default";
}

export function getTagDisplayName(index, name) {
  return isHotTag(index) ? `🔥 ${name}` : name;
}
