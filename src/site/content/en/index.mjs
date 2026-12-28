import { appTitle, appDescription, updates, articles } from "./library.mjs";
import { ui } from "./ui.mjs";
import { home } from "./home.mjs";
import { guides, guideIndex } from "./guides.mjs";
import { legal, notFound } from "./legal.mjs";

export default {
  code: "en",
  hreflang: "en",
  locale: "en-US",
  nativeName: "English",
  paths: {
    home: "/en/",
    guides: "/en/guides/",
    imprint: "/en/imprint/",
    privacy: "/en/privacy/",
    contact: "/en/contact/",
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
