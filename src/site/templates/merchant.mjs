import { readFile } from "node:fs/promises";
import { e } from "./html.mjs";

export const merchantPaths = {
  de: { notice: "/de/app-datenschutz/", dpa: "/de/auftragsverarbeitung/" },
  en: { notice: "/en/app-privacy/", dpa: "/en/data-processing-agreement/" },
};

const labels = {
  de: ["App-Datenschutz", "Auftragsverarbeitung"],
  en: ["App privacy", "Data processing agreement"],
  es: ["Privacidad de la app", "Acuerdo de tratamiento de datos"],
  it: ["Privacy dell’app", "Accordo sul trattamento dei dati"],
  fr: ["Confidentialité de l’application", "Accord de traitement des données"],
  nl: ["App-privacy", "Verwerkersovereenkomst"],
  pl: ["Prywatność w aplikacji", "Umowa powierzenia przetwarzania danych"],
  pt: ["Privacidade da aplicação", "Acordo de tratamento de dados"],
};

export function merchantLinks(code, list = false) {
  const local = merchantPaths[code];
  const paths = local || merchantPaths.en;
  return ["notice", "dpa"]
    .map((key, i) => {
      const link = `<a href="${paths[key]}" hreflang="${local ? code : "en"}">${e(labels[code][i])}${local ? "" : " (EN)"}</a>`;
      return list ? "<li>" + link + "</li>" : link;
    })
    .join(list ? "" : " · ");
}

// Document sources contain a title, a lead, headings and paragraphs or lists.
export async function merchantDocument(code, key) {
  const path = new URL(
    `../content/merchant/${key}.${code}.md`,
    import.meta.url,
  );
  const source = (await readFile(path, "utf8")).trim();
  const [intro, ...parts] = source.split(/^## /m);
  const [heading, lead] = intro.trim().split("\n\n");
  if (!heading.startsWith("# ") || !lead || !parts.length)
    throw Error(path.href);
  const sections = parts.map((part) => {
    const [title, ...paragraphs] = part.trim().split(/\n\n+/);
    if (!paragraphs.length) throw Error(title);
    return {
      title,
      body: paragraphs.map((p) =>
        p.startsWith("- ") ? { ul: p.slice(2).split("\n- ") } : p,
      ),
    };
  });
  const declaration =
    key === "dpa"
      ? sections[0].body
          .find((p) => typeof p === "string" && /^\*\*[^*]+\*\* · [„“]/.test(p))
          ?.split(" · ")[1]
          ?.slice(1, -1)
      : null;
  if (key === "dpa" && !declaration?.includes("1.0"))
    throw Error("Missing agreement declaration");
  return {
    meta: { title: heading.slice(2), description: lead },
    lead,
    sections,
    declaration,
    noindex: true,
    lastUpdated: "2026-12-29",
    merchant: key,
    version: "1.0",
  };
}
