import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {
  code: "de",
  hreflang: "de",
  locale: "de-DE",
  nativeName: "Deutsch",
  paths: {
    home: "/de/",
    guides: "/de/ratgeber/",
    imprint: "/de/impressum/",
    privacy: "/de/datenschutz/",
    contact: "/de/kontakt/",
  },
  ui,
  home,
  guides,
  guideIndex,
  legal,
  notFound,
};
