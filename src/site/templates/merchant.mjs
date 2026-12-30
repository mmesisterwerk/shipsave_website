import { readFile } from "node:fs/promises";
import { e } from "./html.mjs";

export const merchantPaths = {
  de: { notice: "/de/app-datenschutz/", dpa: "/de/auftragsverarbeitung/" },
  en: { notice: "/en/app-privacy/", dpa: "/en/data-processing-agreement/" },
};

const labels = {
  de: ["App-Datenschutz", "Nutzungsbedingungen & AVV"],
  en: ["App privacy", "Terms & DPA"],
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
  return {
    meta: { title: heading.slice(2), description: lead },
    lead,
    sections,
    noindex: true,
    lastUpdated: "2026-12-30",
    merchant: key,
    version: "1.2",
  };
}

// This notice belongs next to the installation link, before the move to Shopify.
const installText = {
  de: ["Mit der Installation oder Nutzung akzeptierst du die", "Nutzungsbedingungen einschließlich AVV"],
  en: ["By installing or using DealDuo, you accept the", "terms of use, including the DPA"],
  es: ["Al instalar o usar DealDuo, aceptas las", "condiciones de uso, incluido el acuerdo de tratamiento de datos"],
  fr: ["En installant ou en utilisant DealDuo, vous acceptez les", "conditions d’utilisation, y compris l’accord de traitement des données"],
  it: ["Installando o utilizzando DealDuo, accetti le", "condizioni d’uso, incluso l’accordo sul trattamento dei dati"],
  nl: ["Door DealDuo te installeren of te gebruiken, ga je akkoord met de", "gebruiksvoorwaarden, inclusief de verwerkersovereenkomst"],
  pl: ["Instalując DealDuo lub korzystając z aplikacji, akceptujesz", "warunki korzystania z usługi wraz z umową powierzenia przetwarzania danych"],
  pt: ["Ao instalar ou utilizar a DealDuo, aceita os", "termos de utilização, incluindo o acordo de tratamento de dados"],
};
export function installTerms(code) {
  const [lead, title] = installText[code];
  const doc = code === "de" ? "de" : "en";
  return `<p class="install-terms">${e(lead)} <a href="${merchantPaths[doc].dpa}" hreflang="${doc}">${e(title)}${doc === code ? "" : " (EN)"}</a>.</p>`;
}
