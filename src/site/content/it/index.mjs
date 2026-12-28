import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {

  "code": "it",
  "hreflang": "it",
  "locale": "it-IT",
  "nativeName": "Italiano",
  "paths": {
    "home": "/it/",
    "guides": "/it/guide/",
    "imprint": "/it/note-legali/",
    "privacy": "/it/privacy/",
    "contact": "/it/contatti/"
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
