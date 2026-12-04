// Markdown for thoughts posts, with the notebook's own touches.

import { Marked } from "marked";

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const md = new Marked({ gfm: true, breaks: true });
md.use({
  extensions: [{
    // ==text== draws the yellow highlighter.
    name: "highlight",
    level: "inline",
    start: (src: string) => src.indexOf("=="),
    tokenizer(src: string) {
      const m = /^==(?=\S)([\s\S]*?\S)==/.exec(src);
      if (m) return { type: "highlight", raw: m[0], tokens: this.lexer.inlineTokens(m[1]) };
    },
    renderer(token) {
      return `<mark class="hl">${this.parser.parseInline(token.tokens ?? [])}</mark>`;
    },
  }],
  renderer: {
    // Links to other sites open in a new tab.
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:\/\//.test(href);
      const t = title ? ` title="${escapeAttr(title)}"` : "";
      return `<a href="${escapeAttr(href)}"${t}${ext ? ' target="_blank" rel="noreferrer"' : ""}>${text}</a>`;
    },
    // Images become taped-in polaroids; the image title is the handwritten caption.
    image({ href, title, text }) {
      const cap = title || "";
      return `<figure class="snap"><img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" decoding="async" />${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
    },
  },
});

/** Markdown to HTML. */
export const toHtml = (markdown: string) => md.parse(markdown) as string;

/** Markdown to plain text, for excerpts and word counts. */
export function toPlainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/^\s*([-*_]\s*){3,}$/gm, " ")
    .replace(/[*`~]|==/g, "")
    .replace(/(^|\s)_+|_+(?=\s|[.,!?;:]|$)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Splits optional `key: value` front matter between --- lines from the body. */
export function frontMatter(src: string): { data: Record<string, string>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!m) return { data: {}, body: src };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_]+)\s*:\s*(.*)$/.exec(line.trim());
    if (kv) data[kv[1].toLowerCase()] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return { data, body: src.slice(m[0].length) };
}
