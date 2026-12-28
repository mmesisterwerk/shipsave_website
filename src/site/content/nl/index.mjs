import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {

  "code": "nl",
  "hreflang": "nl",
  "locale": "nl-NL",
  "nativeName": "Nederlands",
  "paths": {
    "home": "/nl/",
    "guides": "/nl/gidsen/",
    "imprint": "/nl/bedrijfsgegevens/",
    "privacy": "/nl/privacy/",
    "contact": "/nl/contact/"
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
