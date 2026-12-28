import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {

  "code": "pt",
  "hreflang": "pt",
  "locale": "pt-PT",
  "nativeName": "Português (Portugal)",
  "paths": {
    "home": "/pt/",
    "guides": "/pt/guias/",
    "imprint": "/pt/informacao-legal/",
    "privacy": "/pt/privacidade/",
    "contact": "/pt/contacto/"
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
