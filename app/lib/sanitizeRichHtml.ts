/**
 * Safe HTML sanitizer for Admin rich-text project descriptions.
 * Allows Word-style formatting tags and safe inline styles while stripping
 * scripts, event handlers, iframes, and dangerous URLs.
 */

const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "div",
  "span",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "strike",
  "del",
  "mark",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "font",
  "sub",
  "sup",
]);

const ALLOWED_STYLE_PROPS = new Set([
  "color",
  "background-color",
  "background",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-align",
  "text-decoration",
]);

export function containsRichHtml(value: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(value || "");
}

export function stripRichHtml(value: string): string {
  if (!value) return "";
  return value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6]|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function sanitizeStyleAttribute(rawStyle: string): string {
  const safeParts: string[] = [];
  rawStyle.split(";").forEach((decl) => {
    const colonIdx = decl.indexOf(":");
    if (colonIdx === -1) return;
    const prop = decl.slice(0, colonIdx).trim().toLowerCase();
    const val = decl.slice(colonIdx + 1).trim();
    if (!ALLOWED_STYLE_PROPS.has(prop)) return;
    // Block url(), expression(), javascript:
    if (/url\s*\(|expression\s*\(|javascript:/i.test(val)) return;
    safeParts.push(`${prop}: ${val}`);
  });
  return safeParts.join("; ");
}

/**
 * Sanitizes rich HTML on the client via DOMParser (and falls back safely on SSR).
 */
export function sanitizeRichHtml(rawHtml: string): string {
  if (!rawHtml) return "";

  // Convert legacy plain text newlines into paragraphs cleanly
  if (!containsRichHtml(rawHtml)) {
    return rawHtml
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\r?\n/g, "<br />");
  }

  // Lightweight regex strip during SSR before hydration
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return rawHtml
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/\son\w+="[^"]*"/gi, "")
      .replace(/\son\w+='[^']*'/gi, "");
  }

  const doc = new DOMParser().parseFromString(rawHtml, "text/html");

  const walk = (node: Node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        const tag = el.tagName.toLowerCase();

        if (tag === "script" || tag === "style" || tag === "iframe" || tag === "object") {
          el.remove();
          continue;
        }

        if (!ALLOWED_TAGS.has(tag)) {
          // Unwrap disallowed tag while keeping its safe children
          walk(el);
          el.replaceWith(...Array.from(el.childNodes));
          continue;
        }

        // Scrub all attributes except safe style + font face/size/color
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (name === "style") {
            const cleaned = sanitizeStyleAttribute(attr.value);
            if (cleaned) el.setAttribute("style", cleaned);
            else el.removeAttribute("style");
          } else if (tag === "font" && (name === "color" || name === "face" || name === "size")) {
            // Allowed legacy execCommand font attributes
          } else {
            el.removeAttribute(attr.name);
          }
        }

        walk(el);
      }
    }
  };

  walk(doc.body);
  return doc.body.innerHTML;
}
