import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {

  "code": "pl",
  "hreflang": "pl",
  "locale": "pl-PL",
  "nativeName": "Polski",
  "paths": {
    "home": "/pl/",
    "guides": "/pl/poradniki/",
    "imprint": "/pl/dane-firmy/",
    "privacy": "/pl/prywatnosc/",
    "contact": "/pl/kontakt/"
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
