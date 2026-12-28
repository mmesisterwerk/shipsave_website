// Tiny HTML helpers shared by all templates.

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const e = escapeHtml;

// Converts a very small, safe inline markup subset used in content files:
// **bold**, `code`, and [text](href). Everything else is escaped.
export function inline(text) {
  let out = escapeHtml(text);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => {
    const external = /^https?:\/\//i.test(href);
    const rel = external ? ' rel="noopener"' : "";
    const target = external ? ' target="_blank"' : "";
    return `<a href="${href}"${rel}${target}>${label}</a>`;
  });
  return out;
}

// Renders an array of content blocks:
//   string               -> <p>
//   { ul: [...] }        -> <ul>
//   { ol: [...] }        -> <ol>
//   { note: "..." }      -> <aside class="note">
//   { h3: "..." }        -> <h3>
//   { figure: fn|html }  -> raw HTML (already safe)
//   { table: {head:[], rows:[[]]} }
export function blocks(items) {
  return (items || [])
    .map((item) => {
      if (typeof item === "string") return `<p>${inline(item)}</p>`;
      if (item.ul) return `<ul>${item.ul.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`;
      if (item.ol) return `<ol>${item.ol.map((li) => `<li>${inline(li)}</li>`).join("")}</ol>`;
      if (item.note) return `<aside class="note" role="note">${inline(item.note)}</aside>`;
      if (item.h3) return `<h3>${inline(item.h3)}</h3>`;
      if (item.html) return item.html;
      if (item.table) {
        const head = `<thead><tr>${item.table.head.map((h) => `<th scope="col">${inline(h)}</th>`).join("")}</tr></thead>`;
        const rows = item.table.rows
          .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${inline(c)}</th>` : `<td data-label="${e(item.table.head[i])}"><span>${inline(c)}</span></td>`)).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table>${head}<tbody>${rows}</tbody></table></div>`;
      }
      return "";
    })
    .join("\n");
}

export function jsonLd(data) {
  // "<" must be escaped inside <script> to prevent breaking out of the tag.
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
