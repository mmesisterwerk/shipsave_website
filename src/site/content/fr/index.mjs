import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {

  "code": "fr",
  "hreflang": "fr",
  "locale": "fr-FR",
  "nativeName": "Français",
  "paths": {
    "home": "/fr/",
    "guides": "/fr/guides/",
    "imprint": "/fr/mentions-legales/",
    "privacy": "/fr/confidentialite/",
    "contact": "/fr/contact/"
  },
  ui,
  home,
  appTitle,
  appDescription,
  guides: [...guides.map(g => ({...g, ...updates.find(item => item.key === g.key)})), ...articles],
  guideIndex,
  legal,
  notFound,
};
