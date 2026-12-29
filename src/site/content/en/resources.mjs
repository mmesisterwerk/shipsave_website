export default {
  "hub": "Tools",
  "tests": "Checkout tests",
  "about": "About DealDuo",
  "hubIntro": "Plan a Shopify promotion with nine free tools and comparisons. Calculations run in your browser.",
  "testsIntro": "Five Shopify development store tests show what customers would pay and when checkout rejected a code.",
  "aboutIntro": "DealDuo is developed by boncici ecom in Germany. We want merchants to see exactly what a discount code will do before sending a campaign.",
  "owner": "Development and editorial responsibility",
  "method": "How we test",
  "methodText": "We set up an offer with known prices in a Shopify development store. We compare totals with and without the code, change one condition and check merchandise and shipping separately. We use simulated orders to test redemption. The tables show euro amounts and contain no customer data.",
  "testNote": "Results reflect the tested setup. Your shipping profiles, customer groups and other discounts may change the outcome.",
  "readTest": "Read the test report",
  "details": "In detail",
  "use": "Try it",
  "readAlso": "Related",
  "findings": {
    "bulk": "Four batches yielded 2,503 distinct codes. After an interruption only 251 of the last 252 were confirmed. Resuming the batch produced exactly 252 unique codes in the file. We checked ten CSV exports.",
    "shipping": "On €100 of goods with €10 off, DHL Paket normally cost €6.49. The service name “DHL Paket” worked. The longer heading with the carrier name left shipping payable. A cap one cent below the rate also failed to qualify.",
    "stack": "Two compatible order discounts brought the total to €49.99. Changing profiles removed exactly €5 of segment savings. The other discount remained. A separate pair with incompatible settings did not stack.",
    "limits": "We completed one simulated order per large batch. Checkout rejected each used code and accepted a different code from the same batch. The admin count caught up later. Ending the batches also blocked unused codes.",
    "products": "With 10% off from €60 and free shipping from €80, only eligible products counted. The €24.90 accessory did not help reach the threshold. A second eligible unit made express delivery free."
  },
  "copy": "Copy",
  "copied": "Copied",
  "next": "New code",
  "download": "Download CSV",
  "prefixHint": "1–10 letters (A–Z) or digits",
  "local": "Codes are generated in your browser. Activate them in Shopify before distribution. Existing codes are not checked.",
  "blank": "Check the highlighted values.",
  "postage": "Shipping cost",
  "margin": "Margin before discount",
  "target": "Target contribution",
  "impossible": "The margin must exceed the discount.",
  "accepted": "Accepted",
  "excluded": "Rejected",
  "required": "Required order value",
  "eligible": "Eligible items",
  "paid": "Other items",
  "need": "What are you planning?",
  "simple": "One code for all customers",
  "advanced": "Specific shipping rate, price limit or destination country",
  "audience": "Specific customers, segments or markets",
  "threshold": "Separate free shipping threshold",
  "currencies": "Custom discount amount by currency",
  "longer": "More than 7 days of redemptions or 14 days of orders",
  "exportExisting": "Export an existing batch as CSV",
  "simultaneous": "Concurrent campaigns",
  "listOnly": "Import existing codes",
  "basic": "Two separate discounts",
  "auto": "Automatic combination",
  "nativeTip": "For two separate offers, allow the combination on both discounts in Shopify.",
  "autoTip": "The listing describes automatic combinations of product, order and shipping discounts.",
  "listTip": "The listing covers generating unique codes and importing existing lists.",
  "comboTip": "One combo code ties a discount to a shipping rule. DealDuo also supports batches of up to 1,000 codes.",
  "pages": {
    "bulk": {
      "slug": "shopify-bulk-discount-codes",
      "title": "Shopify bulk discount code generator",
      "intro": "Generate up to 1,000 distinct code ideas with a shared prefix. Download a CSV list for your campaign.",
      "tip": "Wait until the codes are active in your store before printing them. DealDuo Pro lets you set rules once per batch and track which codes have been redeemed."
    },
    "combo": {
      "slug": "shopify-discount-free-shipping",
      "title": "Shopify discount and free shipping calculator",
      "intro": "Compare standard and express totals with a single combo code. Only standard shipping is free in this calculation.",
      "tip": "The shopper saves the discount on goods and the standard shipping charge. With express, they pay the full express rate on top of the reduced merchandise total."
    },
    "generator": {
      "slug": "discount-code-generator",
      "title": "Free Shopify discount code generator",
      "intro": "Create a single code with your own prefix. Copy it into your Shopify discount or generate another version.",
      "tip": "A prefix helps you recognise the offer. Set a usage limit of one in Shopify if the code should work just once."
    },
    "csv": {
      "slug": "shopify-discount-csv",
      "title": "Test a Shopify discount code CSV export",
      "intro": "Filter a sample batch by redemption status and download just the matching rows to check the file before importing.",
      "tip": "Open the file as UTF-8 with a semicolon delimiter. An unused code may already be in someone’s inbox."
    },
    "products": {
      "slug": "shopify-product-discount",
      "title": "Shopify product discounts in a mixed cart",
      "intro": "Take 10% off selected products only. Compare two shipping rules with other items in the same cart.",
      "tip": "Under the strict rule, an excluded item blocks free shipping. Under the spend rule, only eligible items count towards the threshold. Both keep the product discount on eligible lines."
    },
    "compare": {
      "slug": "shopify-discount-app-comparison",
      "title": "Shopify discount apps compared",
      "intro": "Which solution fits your promotion? Compare Shopify, DealDuo, OneCode and Bulk Discount Code Bot for four common tasks.",
      "tip": "The linked App Store listings are the source for third-party features. We have not tested those apps ourselves. Check pricing and requirements with each provider."
    },
    "shipping": {
      "slug": "free-shipping-calculator",
      "title": "Free shipping threshold calculator for Shopify",
      "intro": "How much must customers spend for you to keep your target amount after discount and shipping? Use your own costs to find the threshold.",
      "tip": "Divide shipping plus your target contribution by the margin rate minus the discount rate. Use amounts excluding tax on the same basis and include additional costs in your target."
    },
    "plans": {
      "slug": "free-vs-pro",
      "title": "DealDuo Free vs Pro for your store",
      "intro": "Choose your next campaign and compare planned prices in your store’s billing currency.",
      "tip": "Free works for back-to-back offers that use Free features. Even one code needs Pro for a separate free shipping threshold or a specific audience. Your Shopify billing currency determines your plan price, regardless of the checkout currency."
    },
    "newsletter": {
      "slug": "newsletter-discount-codes",
      "title": "Plan Shopify newsletter discount codes",
      "intro": "How many new codes do you need? Subtract duplicate contacts and recipients who already have a code from your mailing list.",
      "tip": "Count existing assignments after deduplication. Reuse each contact’s original code in a reminder."
    }
  },
  "csvCode": "Code",
  "redemptions": "Redemptions",
  "csvUsed": "Used",
  "csvUnused": "Unused",
  "contactTitle": "Contact the DealDuo team",
  "hubTitle": "Shopify promotion tools",
  "testsTitle": "Five Shopify checkout tests",
  "reportTitles": {
    "bulk": "2,503 discount codes and ten CSV files",
    "shipping": "DHL Paket and the €6.49 rate cap",
    "stack": "Two discounts and a different customer",
    "limits": "Can a code be redeemed twice?",
    "products": "Which items count towards free shipping?"
  },
  "batches": "Batches of up to 1,000 codes",
  "match": "Suggested option"
};
