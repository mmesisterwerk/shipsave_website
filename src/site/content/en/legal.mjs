import { siteConfig } from "../../../../site.config.mjs";
import { escapeHtml } from "../../templates/html.mjs";

export const legal = {
  imprint: {
    meta: {
      title: "Legal notice",
      description: "Legal notice (Impressum) and provider identification for DealDuo.",
    },
    noindex: true,
    placeholderWarning: "",
    lastUpdated: "2026-12-27",
    sections: [
      {
        title: "Provider information (§ 5 DDG, German Digital Services Act)",
        body: [
          {
            html: `<address>
  <p><strong>${escapeHtml(siteConfig.providerName)}</strong><br>
  Owner: ${escapeHtml(siteConfig.providerOwner)}<br>
  Sole proprietorship<br>
  Mareschstr. 12<br>
  12055 Berlin<br>
  Germany</p>
</address>`,
          },
        ],
      },
      {
        title: "Represented by",
        body: [siteConfig.providerOwner],
      },
      {
        title: "Contact",
        body: [{ ul: [`E-mail: ${siteConfig.contactEmail}`] }],
      },
      {
        title: "Register entry and VAT",
        body: [
          {
            ul: [
              `VAT identification number pursuant to § 27a UStG: ${siteConfig.providerVatId}`,
            ],
          },
        ],
      },
      {
        title: "Responsible for content",
        body: [`${siteConfig.providerOwner}, Mareschstr. 12, 12055 Berlin, Germany`],
      },
      {
        title: "Dispute resolution",
        body: [
          "We are willing to participate in dispute resolution proceedings before a consumer arbitration body. For eligible cases, the responsible body is the Universalschlichtungsstelle des Bundes, Zentrum für Schlichtung e.V., Straßburger Straße 8, 77694 Kehl am Rhein, Germany, [www.universalschlichtungsstelle.de](https://www.universalschlichtungsstelle.de/).",
        ],
      },
      {
        title: "Trademarks",
        body: [
          "Shopify is a trademark of Shopify Inc. DealDuo is an independent project.",
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: "Privacy policy",
      description: "How DealDuo handles data for hosting, the calculator and contact requests.",
    },
    noindex: true,
    placeholderWarning: "",
    lastUpdated: "2026-12-27",
    lead: "This site does not use tracking scripts, advertising cookies or analytics tools. Here's what data is still processed, and why.",
    sections: [
      {
        title: "1. Controller",
        body: [
          `${siteConfig.providerName}, owner: ${siteConfig.providerOwner}, Mareschstr. 12, 12055 Berlin, Germany, e-mail: ${siteConfig.contactEmail}. Further details are in the [legal notice](/en/imprint/).`,
        ],
      },
      {
        title: "2. Overview: what this website does, and doesn't do",
        body: [
          {
            ul: [
              "We use **no** analytics, tracking or marketing services (no Google Analytics, no ad pixels, no social media plugins).",
              "We set **no** cookies for our own purposes. We will update this policy if the technical setup changes.",
              "The website is delivered via **Cloudflare** (hosting and protection).",
              "The calculator processes all inputs locally in your browser.",
            ],
          },
        ],
      },
      {
        title: "3. Hosting and delivery via Cloudflare",
        body: [
          "This website is served via Cloudflare Workers by Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA (or Cloudflare Germany GmbH for EU customers). When you visit, Cloudflare processes technically necessary data such as IP address, date and time, requested URL, referrer, browser type and operating system in order to deliver the site and protect it from attacks.",
          "The legal basis is our legitimate interest in secure and performant delivery (Art. 6(1)(f) GDPR). Cloudflare may process data in the USA. We have a [data processing agreement](https://www.cloudflare.com/cloudflare-customer-dpa/) with Cloudflare. EU standard contractual clauses and the EU-U.S. Data Privacy Framework apply to transfers to third countries where applicable.",
          "More information: [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/).",
        ],
      },
      {
        title: "4. Contacting us",
        body: [
          "If you contact us by e-mail, we process the data you provide in order to handle your enquiry (Art. 6(1)(b) or (f) GDPR). The data is deleted once it is no longer required for that purpose and no statutory retention obligations apply.",
        ],
      },
      {
        title: "5. Server logs",
        body: [
          "Cloudflare retains technical Worker logs, such as requests and errors, for troubleshooting and service protection.",
        ],
      },
      {
        title: "6. Your rights",
        body: [
          "You have the right to access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on Art. 6(1)(f) GDPR (Art. 21). You may also lodge a complaint with a data protection supervisory authority. Please use the contact details in section 1.",
        ],
      },
      {
        title: "7. Changes",
        body: ["We update this policy when the technologies we use or the legal situation change. The version published here applies."],
      },
    ],
  },

  contact: {
    meta: { title: "Contact", description: "Get in touch with DealDuo about discount codes and shipping rules." },
    lead: "Planning a promotion? Tell us which shipping rates you want to include.",
    sections: [
      { title: "Email", body: [`[${siteConfig.contactEmail}](mailto:${siteConfig.contactEmail})`, "Please leave out credentials and customer details."] },
    ],
  },
};

export const notFound = {
  title: "Page not found",
  text: "The address you requested doesn't exist or has moved.",
  home: "Go to homepage",
  guides: "Browse the guides",
};
