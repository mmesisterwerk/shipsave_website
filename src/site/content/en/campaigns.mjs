export default {
  "report": {
    "slug": "shopify-discount-code-report",
    "title": "How to track Shopify discount codes after refunds",
    "metaTitle": "Track Shopify discount codes after refunds",
    "kicker": "Discount reports",
    "intro": "Three customers used a code and paid €270. You later refunded €30. If you want to know how much they paid after refunds, the answer is €240. If you want to know how many of your codes were used, start with redemptions.",
    "description": "Compare redemptions with payments, separate merchandise and shipping discounts, and check a Shopify discount code report without counting an order twice.",
    "sections": [
      {
        "id": "native",
        "title": "Where Shopify reports discount sales",
        "body": [
          "In Shopify Analytics, open Reports and look for Sales by discount codes. Choose the campaign dates and check whether you are looking at a discount name or an individual code. The report covers affected line items. A full-price water bottle bought with a discounted backpack can be part of the payment even when the report only includes the backpack.",
          {
            "note": "A combined order can appear in more than one discount row. Match by order ID before adding up orders across promotions."
          }
        ]
      },
      {
        "id": "case",
        "title": "Three orders and a partial refund",
        "body": [
          "Each code takes 10% off the goods and covers €4.90 standard shipping. Prices include tax. Only the second customer receives a partial refund.",
          {
            "table": {
              "head": [
                "Code",
                "Goods",
                "Paid",
                "Refunded",
                "Remaining"
              ],
              "rows": [
                [
                  "01",
                  "€80",
                  "€72",
                  "€0",
                  "€72"
                ],
                [
                  "02",
                  "€100",
                  "€90",
                  "€30",
                  "€60"
                ],
                [
                  "03",
                  "€120",
                  "€108",
                  "€0",
                  "€108"
                ],
                [
                  "Total",
                  "€300",
                  "€270",
                  "€30",
                  "€240"
                ]
              ]
            }
          },
          "The original discounts were €30 on goods and €14.70 on shipping. Both are already reflected in the payment. The average payment after refunds is €80 per order. Your carrier invoice tells you what shipping actually cost."
        ]
      },
      {
        "id": "rates",
        "title": "What share of the batch was redeemed?",
        "body": [
          "Ten single-use codes were created. Only six went out in a [newsletter campaign](guide:newsletter). Three redemptions give you two different rates.",
          {
            "table": {
              "head": [
                "Measure",
                "Calculation",
                "Rate"
              ],
              "rows": [
                [
                  "Batch used",
                  "3 out of 10 created",
                  "30%"
                ],
                [
                  "Issued codes redeemed",
                  "3 out of 6 distributed",
                  "50%"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "Read the figures in DealDuo",
        "body": [
          "Run the order report for your campaign dates in the store’s time zone. Canceled orders are excluded. Later refunds update the amount on the original order date, so run the same report again after your returns window closes. The daily CSV groups orders, payments after refunds, original merchandise and shipping discounts, and refunds by day.",
          "The first two orders were placed on the same day. The daily CSV therefore shows €132 and €108 on successive days. Check payments by individual code in the app. If an order has two tracked codes, the full payment appears on both rows. The overall total counts it once.",
          "Redemption tracking starts when you first open analytics. Late updates can move a redemption into the next day. A dash means a missing reading. Today’s figures are provisional.",
          "The Pro ranking is based on lifetime uses. A period comparison needs complete readings for both windows. Older orders beyond 60 days require additional Shopify authorization."
        ]
      },
      {
        "id": "checklist",
        "title": "How to compare two batches",
        "body": [
          "Create a [separate batch of codes](guide:bulk) per channel. Allow the same time for returns and check cancellations, test orders and duplicate order IDs before comparing the results.",
          {
            "ol": [
              "Record both the number of codes created and the number distributed.",
              "If you created ten, sent six and saw three redeemed, you used 30% of the batch and 50% of distributed codes.",
              "Compare equal time windows. Divide €240 by six to get €40 per code sent. Include unused codes in that denominator."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Can I add up the payments by code?",
        "a": "An order with two eligible codes appears under both for its full amount. Count it once using the overall total."
      },
      {
        "q": "Is a shipping discount a shipping expense?",
        "a": "It measures how much the customer saved on shipping. Your actual cost may differ."
      },
      {
        "q": "How far back can I look?",
        "a": "Free covers up to 14 days of orders and seven days of redemptions. Pro covers up to 90 days of redemptions from the first measurement. Order history depends on Shopify permissions."
      },
      {
        "q": "Does every redemption represent an extra sale?",
        "a": "Some people would have bought anyway. Compare randomized groups with and without the offer to estimate additional sales."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Sales reports",
        "href": "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Export discounts",
        "href": "https://help.shopify.com/en/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Calculate your single-use code redemption rate",
      "labels": [
        "Created",
        "Issued",
        "Redeemed"
      ],
      "results": [
        "Of all codes created",
        "Of all codes issued",
        "Not yet issued"
      ],
      "reset": "Load example",
      "error": "Use whole numbers starting at zero. Redemptions cannot exceed issued codes, and issued codes cannot exceed created codes.",
      "download": "Download sample daily report (CSV)",
      "columns": [
        "Date",
        "Orders",
        "Payments after refunds",
        "Merchandise discounts",
        "Shipping discounts",
        "Refunds"
      ]
    }
  },
  "bulk": {
    "title": "How to create up to 1,000 unique Shopify discount codes in bulk",
    "metaTitle": "Shopify bulk codes – 1,000 unique discount codes",
    "description": "Generate a batch of single-use Shopify discount codes, verify your CSV and match each code to one package insert or newsletter subscriber.",
    "intro": "You need a different code for each of 1,000 parcels. Every recipient should get 10% off their next order and free standard shipping with one code. Set up the offer once, generate unique codes in bulk and check the print file before it goes to the printer.",
    "sections": [
      {
        "id": "choice",
        "title": "One code with 1,000 uses or 1,000 single-use codes?",
        "body": [
          "If a shopper shares a public code online, other shoppers can use up the entire allowance. Sharing a single-use code puts just one redemption at risk.",
          {
            "table": {
              "head": [
                "Goal",
                "Setup",
                "Check"
              ],
              "rows": [
                [
                  "Public sale",
                  "One shared code",
                  "Total redemptions allowed"
                ],
                [
                  "One voucher per parcel",
                  "One unique code per insert",
                  "Each print position is different"
                ],
                [
                  "One benefit per shopper",
                  "Additional customer limit",
                  "Test two codes with one customer"
                ]
              ]
            }
          },
          {
            "note": "A unique code is not automatically tied to its recipient. Someone with two valid codes could use both on separate orders unless you add a customer limit."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Set up the batch in Shopify",
        "body": [
          {
            "ol": [
              "Keep inserts and email in separate batches so you can compare results by channel.",
              "In DealDuo Pro, choose a merchandise discount alone or pair it with free shipping. For this offer, take 10% off the order and cover only the Standard rate. Keep Express at full price.",
              "Check dates and the store time zone. Use a separate test code with identical rules to keep all 1,000 production codes available.",
              "Set the quantity and a prefix such as PARCEL. Each Pro batch holds 2 to 1,000 codes. Wait for Shopify to confirm the final count.",
              "Export the CSV. You need 1,000 nonempty codes and 1,000 distinct values. Exclude the header from both counts."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Planning a print run of 1,500 cards",
        "body": [
          "Use two prefixes with the same terms so you can trace missing cards to the right box. Check for duplicates across both files.",
          {
            "table": {
              "head": [
                "Cards",
                "Pro batches",
                "Unique codes required"
              ],
              "rows": [
                [
                  "300",
                  "1 × 300",
                  "300"
                ],
                [
                  "1,000",
                  "1 × 1,000",
                  "1,000"
                ],
                [
                  "1,500",
                  "1 × 1,000 + 1 × 500",
                  "1,500"
                ]
              ]
            }
          },
          "The [Shopify Admin API](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) accepts up to 250 codes per request for this operation. An app can make several requests for one batch. There is no need to split a 1,000-card job into four files."
        ]
      },
      {
        "id": "editor",
        "title": "Check the CSV before printing",
        "body": [
          "Import the DealDuo file as UTF-8 with a semicolon delimiter. Treat codes as text to preserve leading zeros. Save the original with its status and redemption columns, then assign codes to print positions in a working copy.",
          {
            "table": {
              "head": [
                "Position",
                "Sample code"
              ],
              "rows": [
                [
                  "0001",
                  "PARCEL-7QBK"
                ],
                [
                  "0002",
                  "PARCEL-M9XR"
                ],
                [
                  "0003",
                  "PARCEL-4NDT"
                ]
              ]
            }
          },
          "Compare the first, middle and last cards against the matching rows. If every card shows PARCEL-7QBK, the mail merge is repeating the first record.",
          {
            "note": "Shopify supports [exporting discounts to CSV](https://help.shopify.com/en/manual/discounts/export-discount-codes). The same tool cannot import codes. A list of random strings alone will not create valid checkout discounts."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Recover an interrupted batch",
        "body": [
          "If Shopify confirms 749 of 1,000 codes, check for a pending job before resuming the original batch. Once processing has finished, only 251 codes are missing. Recheck all values after completion.",
          "Record which cards went out. A code can still appear unused while a parcel is in transit. For email, follow the [newsletter workflow](guide:newsletter). After the offer ends, [check payments by code](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "Can I generate these codes for free?",
        "a": "Shopify lets you create a shared code. DealDuo Free supports one active individual code. Generating batches of 2 to 1,000 single-use codes requires Pro."
      },
      {
        "q": "Can I supply my own list of codes?",
        "a": "Use a compatible importer or the Admin API for predefined values. This workflow generates new codes in DealDuo."
      },
      {
        "q": "Does free shipping need a second voucher?",
        "a": "No. A combined offer applies both benefits with one code. Check the shipping rate in a qualifying checkout."
      },
      {
        "q": "Will distributed codes still work after I switch to Free?",
        "a": "Pro batches pause when the paid period ends. Keep the plan active through the redemption deadline you promised."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Discount limits",
        "href": "https://help.shopify.com/en/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Export discounts",
        "href": "https://help.shopify.com/en/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "How to send unique Shopify discount codes in a newsletter",
    "metaTitle": "Shopify discount codes for email campaigns",
    "description": "Plan a Shopify email campaign with a unique code per subscriber, a ready-to-use email, three checkout tests and a redemption rate example.",
    "intro": "A subscriber receives a voucher on Monday and a reminder on Thursday. Will both emails show the same code? Decide how to store that assignment before the first send so you can avoid duplicate vouchers and measure the campaign.",
    "sections": [
      {
        "id": "case",
        "title": "Work out how many new codes you need",
        "body": [
          "Your mailing list has 500 rows including 20 duplicates. Thirty people already have a valid unused code for this offer and should see it again in the reminder.",
          {
            "table": {
              "head": [
                "Step",
                "Calculation",
                "Result"
              ],
              "rows": [
                [
                  "Remove duplicates",
                  "500 − 20",
                  "480 contacts"
                ],
                [
                  "Preserve existing assignments",
                  "480 − 30",
                  "450 new codes"
                ],
                [
                  "Separate the two groups",
                  "450 + 30",
                  "480 recipients"
                ]
              ]
            }
          },
          "Send the first message to the 450 new contacts and reserve the other 30 for a reminder. Recheck opt-outs and suppressed addresses before each send."
        ]
      },
      {
        "id": "checklist",
        "title": "Match a Shopify code to each subscriber",
        "body": [
          {
            "ol": [
              "Define one offer. Here, shoppers get 10% off backpacks when they spend €60 on backpacks, with free standard delivery in Germany. Express costs extra.",
              "Create a [batch of 450 single-use codes](guide:bulk) in DealDuo Pro. Use a campaign prefix and set the deadline in your store time zone.",
              "Save each contact ID, campaign and code together. Use a dedicated field or list per campaign to avoid overwriting the first code.",
              "Send two test messages using separate test codes. The contacts should see different codes. Resending to either contact should show their original code.",
              "Hold back any email with an empty code field. Check for duplicates before sending. A public fallback code would undo the single-use protection."
            ]
          },
          "DealDuo generates codes. Your email tool handles distribution. For [uploaded coupons in Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727), copy only unassigned codes into a CSV with a single column named **Coupon**. Leave status and usage in the original file. Verify that all 450 rows were accepted. Choose either a managed coupon pool or a fixed contact field for the campaign."
        ]
      },
      {
        "id": "editor",
        "title": "Email template for a discount and free shipping",
        "body": [
          "**Subject** · Your next backpack ships free",
          "**Preview** · Get 10% off backpacks when you spend €60 on backpacks, plus free standard delivery in Germany.",
          "**Body** · Planning your next trip? Spend €60 or more on backpacks by Sunday, 14 March 2027 at 23:59 Berlin time. Enter **[YOUR CODE]** at checkout for 10% off backpacks and free standard shipping within Germany. Express delivery costs extra. Your code works once.",
          "**Button** · Shop backpacks",
          "Replace the placeholder with your email tool’s coupon field. Link to the backpack collection. If you also use a discount link, match its code to the text. A parameter such as utm_campaign=backpacks_march can identify traffic. Keep individual codes out of that parameter."
        ]
      },
      {
        "id": "tests",
        "title": "Test three carts before sending",
        "body": [
          "Assume standard shipping costs €4.90 within Germany. Only eligible backpacks count toward the minimum before discounts.",
          {
            "table": {
              "head": [
                "Cart",
                "Delivery",
                "Expected result"
              ],
              "rows": [
                [
                  "€59 backpack and €12 bottle",
                  "Standard",
                  "No discount, €4.90 shipping"
                ],
                [
                  "€60 backpack",
                  "Standard",
                  "€6 off, free shipping"
                ],
                [
                  "€80 backpack",
                  "Express",
                  "€8 off, regular express fee"
                ]
              ]
            }
          },
          "Complete a test purchase with a separate code. Try to reuse it, then check expiry with a separate short-lived test offer."
        ]
      },
      {
        "id": "measure",
        "title": "Send the reminder and measure the campaign",
        "body": [
          "Refresh redemption records and compare them with your assignment list. Allow for reporting delays. Exclude buyers and send everyone else their original code with a short deadline reminder.",
          "**Reminder subject** · Your backpack offer ends on Sunday",
          "If all 450 initial messages were delivered and 45 of those codes were redeemed, the rate is **45 ÷ 450 = 10%**. The other 30 codes belong to the earlier group. A reminder using the same code does not increase the number issued.",
          "Compare [payments after refunds and shipping discounts](guide:report). To test free shipping, randomly split the audience and keep products, discount, dates and send time constant. Compare payments per delivered first email and check your actual shipping expenses."
        ]
      }
    ],
    "questions": [
      {
        "q": "Does each recipient need a separate newsletter?",
        "a": "One template with a dynamic field is enough. Preview the final message with two contacts."
      },
      {
        "q": "Can someone forward the voucher?",
        "a": "Yes. The first eligible person who uses the code can redeem it. Restrict eligible customers if the offer is exclusive."
      },
      {
        "q": "What happens to codes from bounced messages?",
        "a": "Flag them separately. Investigate delivery before reassigning a code, even when Shopify lists it as unused."
      },
      {
        "q": "Why do clicks differ from redemptions?",
        "a": "A subscriber can click and buy without a code, or type the code without clicking. Track both metrics separately."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Upload coupons",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Discount codes",
        "href": "https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
