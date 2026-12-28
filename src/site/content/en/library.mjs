export const appDescription = "DealDuo is a Shopify app in development. It will let merchants offer a percentage or fixed amount off an order and free shipping on selected services with one discount code. The free calculator is available now without installation.";
export const appTitle = "Shopify app for discounts and free shipping in one code";
export const updates = [
  {
    "key": "code",
    "title": "When should you combine Shopify discounts or use one app code?",
    "metaTitle": "Shopify discount combinations vs. a single app code",
    "intro": "Shopify can combine compatible order and shipping discounts. If both savings must depend on entering the same code, an app discount can cover both discount classes.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "A percentage coupon and a checked delivery truck represent two savings."
    },
    "sources": [
      {
        "label": "Shopify Help Center on combining discounts",
        "href": "https://help.shopify.com/en/manual/discounts/discount-combinations"
      },
      {
        "label": "Shopify developer documentation on app discounts",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "If the order discount works but shipping still costs extra, check whether the selected rate is available at the delivery address and eligible for the offer. Then test the minimum spend without other codes.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "A magnifying glass beside a delivery truck illustrates a shipping check."
    },
    "sources": [
      {
        "label": "Shopify Help Center on free shipping discounts",
        "href": "https://help.shopify.com/en/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Shopify Help Center on combining discounts",
        "href": "https://help.shopify.com/en/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-free-standard-shipping-exclude-express",
    "kicker": "Shipping rules",
    "title": "How to offer free standard shipping only on Shopify",
    "metaTitle": "Exclude express from Shopify free shipping",
    "description": "Use a maximum shipping rate in Shopify and learn when a price cap cannot keep express delivery paid across shipping zones.",
    "teaser": "Find out whether a rate cap can reliably exclude express delivery.",
    "intro": "If express always costs more than standard, exclude rates above a set amount in your Shopify free shipping discount. When prices overlap across zones, you need a rule that identifies the service.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Find a cap that works across zones",
        "body": [
          "List the highest standard rate and the lowest express rate across all eligible destinations. A single cap works only if the first is lower than the second.",
          "For $4.90 standard and $12.90 express, edit the free shipping discount, enable the option to exclude rates above a specified amount and enter $5."
        ]
      },
      {
        "title": "Spot the exception",
        "body": [
          "In a second zone, standard costs $6 but a local express courier charges $5. A $6 cap would cover both. A cheapest-rate rule would pick the courier.",
          "If your email promises free standard delivery only, use a rule tied to that specific service. DealDuo is being designed to support this choice."
        ]
      },
      {
        "title": "Check the promise at checkout",
        "body": [
          "Use the same basket for both services in each zone. On an $80 order with 10% off, expect $72 for eligible standard delivery or $84.90 with $12.90 express.",
          "Also test an express-only address. You should still see the order discount and the full express charge."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Standard delivery with a check mark and express delivery with a charge."
    },
    "sources": [
      {
        "label": "Shopify Help Center on free shipping discounts",
        "href": "https://help.shopify.com/en/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Shopify developer documentation on app discounts",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "calculate-free-shipping-threshold-discount",
    "kicker": "Promotion costs",
    "title": "How to calculate a free shipping threshold with a discount",
    "metaTitle": "Free shipping threshold formula with a discount",
    "description": "Set a Shopify free shipping threshold using gross margin, shipping cost and target contribution. Compare 10% off with a fixed $8 discount.",
    "teaser": "Work out the basket value you need to cover shipping and keep your target contribution.",
    "intro": "Divide shipping cost plus target contribution by gross margin minus the percentage discount. Use pre-discount sales before tax and assume a constant gross margin.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Start with your own costs",
        "body": [
          "If goods sell for $100 and cost $60, your gross margin is 40%. A 10% discount leaves $30 before shipping. Use the actual amount you pay to ship the parcel, even if customers normally pay less.",
          "Assume postage and packaging cost $5 and you want $13 left per order. This example leaves out other variable costs."
        ]
      },
      {
        "title": "Compare percentage and fixed discounts",
        "body": [
          "With 10% off, the threshold is **($5 + $13) ÷ (0.40 − 0.10) = $60**. To check, subtract $36 in goods, $6 off and $5 shipping from $60. That leaves $13.",
          "For a fixed $8 discount, add it to the numerator instead. **($5 + $13 + $8) ÷ 0.40 = $65**. This offer needs $5 more in the basket."
        ]
      },
      {
        "title": "Pressure-test the result",
        "body": [
          "Try a basket of lower-margin products and include payment fees or expected returns. If the percentage discount equals or exceeds gross margin, increasing the threshold cannot cover shipping in this model.",
          "Match the pre-tax result to how your store displays prices. The DealDuo calculator compares customer totals and has no access to your product costs."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "A calculator beside a bar chart with a marked threshold."
    },
    "sources": [
      {
        "label": "Shopify on shipping costs and margins",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Shopify Help Center on free shipping discounts",
        "href": "https://help.shopify.com/en/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-first-order-discount",
    "kicker": "Customer eligibility",
    "title": "How to limit a Shopify discount to first orders",
    "metaTitle": "Shopify first-order discount using customer segments",
    "description": "Restrict a Shopify welcome code to customers with no orders. Test whether returning customers can still get free shipping.",
    "teaser": "Why a once-per-customer limit still lets returning shoppers use a welcome code.",
    "intro": "Create a Shopify customer segment using `number_of_orders = 0` and restrict the discount to that segment. A usage limit by itself still allows returning customers who have never used the code.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Set eligibility and usage separately",
        "body": [
          "Save the segment under Customers and select it in the discount’s customer eligibility settings. Add a limit of one use per customer if you also want to restrict repeat use.",
          "Order history determines who qualifies. The usage limit controls how often a customer can redeem this specific discount."
        ]
      },
      {
        "title": "Decide who gets free shipping",
        "body": [
          "A storewide automatic shipping discount can still apply to returning customers. To reserve both benefits for first orders, check eligibility on the shipping discount too and enable the combination on both discounts.",
          "A joint code simplifies entry. Check separately whether your discount app supports the customer segment you need."
        ]
      },
      {
        "title": "Run three checks",
        "body": [
          "Use two test profiles with the same basket and delivery address. Enter each profile’s email address or phone number at checkout. With the code, the profile with no orders should get both benefits. The returning customer should get neither.",
          "Try the new profile without the code as well. If shipping is already free, decide whether that matches the offer before sending the email."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "A qualifying customer profile next to a first-order coupon."
    },
    "sources": [
      {
        "label": "Shopify Help Center on customer eligibility and shareable links",
        "href": "https://help.shopify.com/en/manual/discounts/managing-discounts"
      },
      {
        "label": "Shopify Help Center on combining discounts",
        "href": "https://help.shopify.com/en/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "shopify-shareable-discount-link",
    "kicker": "Email campaigns",
    "title": "Create a Shopify discount link to a collection",
    "metaTitle": "Auto-apply a Shopify discount code with a link",
    "description": "Build a shareable Shopify discount link with a collection redirect, check the email journey and understand the restriction for app discounts.",
    "teaser": "Send shoppers to a collection with the discount code already applied.",
    "intro": "Copy the shareable link for an active Shopify discount code. Add `?redirect=/collections/sale` to open a collection. Customers must still meet the discount conditions.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Build the link",
        "body": [
          "Under Discounts, open your saved code and copy the shareable link. Replace the domain, code and collection path in this example with your own.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Know what the link does",
        "body": [
          "A shareable link carries one discount. The redirect sets the landing page. It does not restrict eligible products or add a second shipping discount.",
          "Shopify admin does not provide these links for codes created by third-party apps. Check the app’s instructions for sharing instead. DUO10 is an example here."
        ]
      },
      {
        "title": "Test the actual email",
        "body": [
          "Open a test email on your phone in a fresh browser session. Tap the button, confirm the collection and add an eligible item.",
          "Enter a delivery address and check the order discount and shipping charge separately. Repeat without the link in a new session to identify automatic discounts."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "A link connects an email to a discount coupon."
    },
    "sources": [
      {
        "label": "Shopify Help Center on customer eligibility and shareable links",
        "href": "https://help.shopify.com/en/manual/discounts/managing-discounts"
      }
    ]
  }
];
