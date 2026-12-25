import sanitizeHTML from "sanitize-html";

export function toPlainText(html: string, max = 160) {
  const text = sanitizeHTML(html, { allowedTags: [], allowedAttributes: {}})
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;
}