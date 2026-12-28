import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {

  "code": "es",
  "hreflang": "es",
  "locale": "es-ES",
  "nativeName": "Español",
  "paths": {
    "home": "/es/",
    "guides": "/es/guias/",
    "imprint": "/es/aviso-legal/",
    "privacy": "/es/privacidad/",
    "contact": "/es/contacto/"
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
