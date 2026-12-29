export default {
  "bulk": {
    "title": "Create 1,000 unique Shopify discount codes in one batch",
    "intro": "Set the rules once in DealDuo Pro and generate up to 1,000 different codes for the same offer.",
    "steps": [
      "Start a batch with a discount alone or add free shipping. Choose the value, eligible products and dates.",
      "Enter a quantity and a short prefix. Wait for Shopify to confirm the batch and check the final count before exporting."
    ],
    "sample": "For 300 parcel inserts, create 300 codes starting with THANKS. Print a different code on each card.",
    "caution": "If only part of the batch is ready, check which codes already exist before generating any more."
  },
  "csv": {
    "title": "Export Shopify discount codes as a CSV file",
    "intro": "Download an entire batch for your records or filter the list to export just the codes you need.",
    "steps": [
      "Open the batch and filter by redemption status. Use the search field to narrow down the results further.",
      "Check the number of matches, export the selection as CSV and import the code column into your spreadsheet as text."
    ],
    "sample": "If 65 of 200 codes have been redeemed, the unused export contains 135 rows plus the header.",
    "caution": "An unused code might already be in someone’s inbox. Check your send history before assigning it to someone else."
  },
  "products": {
    "title": "Limit a Shopify discount to products or collections",
    "intro": "Choose individual products or a collection. Only eligible items count towards the minimum spend in DealDuo.",
    "steps": [
      "Choose products, variants or collections in the editor. This selection is included in Free.",
      "On Free, every item must match your selection for shipping to be free. With Pro, you can instead set a separate spending threshold for eligible items."
    ],
    "sample": "A $60 bag qualifies, but a $20 scarf does not. The $80 cart falls short of a $70 minimum on bags.",
    "caution": "With the stricter shipping rule, a mixed cart can still get the item discount even when shipping costs extra."
  },
  "newsletter": {
    "title": "Send unique Shopify codes in your newsletter",
    "intro": "Give each subscriber a different code from a single batch. Your email platform handles delivery.",
    "steps": [
      "Remove duplicate addresses from your audience. Create the required number of codes and export the batch.",
      "Match each contact to one code. Import it as a custom field in your email platform and insert the field into your template."
    ],
    "sample": "Send previews to two test contacts. Each email should show a different code for the same offer.",
    "caution": "Keep your assignments for follow-ups. A reminder should send the original code again."
  },
  "customers": {
    "title": "Create a Shopify discount for one customer",
    "intro": "Tie a personal offer to a specific Shopify customer record so a forwarded code cannot be used by everyone.",
    "steps": [
      "In Pro, open the customer settings and select the right customer. Shopify requests read access at installation.",
      "Set a usage limit. Try the code at checkout with an eligible test account and a second account outside the offer."
    ],
    "sample": "After a late delivery, offer one customer $10 off their next order. Limit the code to that customer and one redemption.",
    "caution": "If two customers share a name, verify the record in Shopify first. Putting a name in the code does not restrict who can redeem it."
  },
  "limits": {
    "title": "Make a Shopify discount code single-use",
    "intro": "Choose whether to limit the entire promotion, each customer or each individual code.",
    "steps": [
      "Set the total usage limit to one for a single redemption overall. For a public offer, consider one use per customer instead.",
      "Create a batch for inserts or emails that need different codes. Each code in a batch can be redeemed once."
    ],
    "sample": "For 50 gift cards with a discount printed on each, issue 50 codes. One shared code with a total limit of one would stop working after the first order.",
    "caution": "A customer with two different batch codes can place two orders. A limit per code is separate from a limit per customer."
  },
  "creator": {
    "title": "Manage Shopify discount codes for influencers",
    "intro": "Give each creator a separate offer so you can compare redemptions across partnerships.",
    "steps": [
      "Pick short, easy-to-read codes. Set the promoted products and an end date for each campaign.",
      "Use Pro for overlapping DealDuo campaigns. If each creator receives a batch of unique codes, export the batches separately."
    ],
    "sample": "LENA10 and MIKA10 both give 10% off bags. You can check the redemptions for each creator separately.",
    "caution": "Codes can spread to coupon sites. Redemptions alone cannot tell you how much extra revenue a partnership generated."
  },
  "schedule": {
    "title": "Schedule Shopify discounts with start and end dates",
    "intro": "Set both dates in advance so the sale can start while you are away from the shop.",
    "steps": [
      "Choose a start and end time. Check the shop’s time zone against the scheduled time of your announcement.",
      "Look for other offers that run during those hours. On Free, one single-code offer can start the moment another ends."
    ],
    "sample": "Your Friday offer ends at 10 am on Saturday. The weekend offer starts at exactly 10 am. Both fit on Free.",
    "caution": "Midnight marks the start of the selected day. To include all of Sunday, end the offer at midnight on Monday."
  },
  "debug": {
    "title": "Why isn’t my Shopify discount code working?",
    "intro": "Start with one eligible product and remove any other discounts to isolate the problem.",
    "steps": [
      "Check spelling, dates and remaining uses. Then check customer eligibility and the subtotal of eligible items.",
      "If only free shipping is missing, enter a delivery address. Check the selected rate and try removing any excluded products."
    ],
    "sample": "An offer includes 10% off and free standard shipping. Express still costs extra. Select standard shipping and compare totals.",
    "caution": "Recent changes and redemptions can take time to appear. Refresh the list before issuing a replacement code."
  },
  "stack": {
    "title": "Combine Shopify discounts without conflicts",
    "intro": "For two separate offers to work together, both must allow the other discount’s class.",
    "steps": [
      "Open both offers and check the combination settings for product, order and shipping discounts.",
      "Test each code on its own and then apply both together. Compare item prices, the order subtotal and shipping separately."
    ],
    "sample": "A product discount must allow shipping discounts, and the shipping discount must allow product discounts.",
    "caution": "One DealDuo combo code includes two benefits. Adding a separate discount still depends on the combination settings."
  }
};
