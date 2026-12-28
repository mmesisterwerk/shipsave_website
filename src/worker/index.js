import { pickLanguage } from "./language.js";
import { siteConfig } from "../../site.config.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Only the two public hostnames. Keep preview URLs and localhost local.
    const canonical = new URL(siteConfig.origin);
    if (
      url.hostname === "www." + canonical.hostname ||
      (url.hostname === canonical.hostname && url.protocol === "http:")
    ) {
      url.protocol = canonical.protocol;
      url.host = canonical.host;
      return Response.redirect(url.href, 308);
    }
    if (url.pathname !== "/") return env.ASSETS.fetch(request);
    const langs = siteConfig.languages;
    const lang = pickLanguage(request.headers.get("Accept-Language"), langs, langs[0]);
    url.pathname = "/" + lang + "/";
    return new Response(null, {
      status: 302,
      headers: {
        Location: url.href,
        Vary: "Accept-Language",
        "Cache-Control": "no-store",
      },
    });
  },
};
