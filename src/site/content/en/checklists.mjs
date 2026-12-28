export default {
  "code": {
    "title": "Start with the exact words on your banner",
    "steps": [
      "Write the offer down as a shopper would read it. “10% off all backpacks and free standard shipping over €80” leaves room for doubt. If only backpacks count towards the threshold, say how much the customer needs to spend on those items. Specify whether exactly €80 qualifies.",
      "Set the two thresholds separately if you intend to give a discount at €60 and cover shipping at €80. Include a €70 basket in your checks. It should qualify for the merchandise discount while shipping stays at its usual price.",
      "Build another basket of the same value with a different mix of items. Compare each product line and the shipping charge separately. An unexpectedly large product discount can hide a missing shipping discount when you only compare totals."
    ]
  },
  "help": {
    "title": "Trace a missing rate to a shipping profile",
    "steps": [
      "Remove every code and enter a complete delivery address. If the rate is already missing, check the product’s shipping profile, the zone and any weight or price conditions. A discount can only reduce the price of an available service.",
      "Start with a single physical item in stock at a location that ships to this address. Put the other products back one at a time. If the rate disappears after one addition, check the profile for that product first.",
      "For a carrier quote, try two postcodes in the same zone with the same parcel. Record the service name exactly as displayed and the price before applying the code. These are the two values you need to choose a rule."
    ]
  },
  "express": {
    "title": "Test the edges of your delivery promise",
    "steps": [
      "Find the destination with the highest standard rate and the one with the lowest express rate. Get quotes for the same parcel at both addresses. Repeat with a heavier basket to see whether a new weight band reverses the order.",
      "Set a maximum rate equal to the standard price. Remove the code between attempts and try again with a cap one cent lower. Only the first test should make that rate free. Use a paid service for this comparison.",
      "Try an address where standard delivery is unavailable. A rule tied to that service should leave express at full price. If customers in that area cannot claim the advertised benefit, make the exception clear before checkout."
    ]
  },
  "margin": {
    "title": "Pick a threshold that works for your product mix",
    "steps": [
      "Take three common orders. For each, deduct the cost of the goods from sales excluding tax and divide the result by those sales. Start with the lowest of the three margins for a conservative estimate.",
      "Separate flat handling costs from fees that vary with the value of the transaction. Add a flat packing fee to the costs you need to recover. For percentage fees, check which amount the payment service uses as its base.",
      "Test a basket at the proposed threshold and another slightly above it. If the extra item needs a second box, the added postage could exceed the extra margin. Consider restricting the offer to collections with similar shipping costs."
    ]
  },
  "welcome": {
    "title": "Check who will receive a first-order discount",
    "steps": [
      "Decide what counts as a first order. For customers with no recorded orders, try a Shopify segment with the condition `number_of_orders = 0`. Review the members before linking the segment to a discount.",
      "Use one existing profile with no orders and one returning customer. The editor preview illustrates the rule. Enter the test contact details at checkout to check which profile Shopify actually recognises.",
      "Run a separate test for a new guest with no customer record. A known profile with zero orders and a completely new visitor can take different paths. If signing in is required, explain that in the welcome email."
    ]
  },
  "link": {
    "title": "When the link goes to the right page but the discount is missing",
    "steps": [
      "Open the original link in a private window. Add a qualifying item after landing on the page. Go to checkout and check whether you still need to type the code. A successful redirect only proves that the destination works.",
      "Send yourself the finished email with click tracking enabled. Follow the link from the mail app and stay on the same device through checkout. Switching from an in-app browser to another browser may start a fresh session.",
      "Compare the source link with the link in the email. If the code is missing from the sent version, check the template field. If Shopify receives it but rejects it, check the campaign dates and the items in the basket."
    ]
  },
  "bulk": {
    "title": "Prepare a print run of 1,000 vouchers",
    "steps": [
      "Group the cards by the actual offer. If everyone gets the same discount under the same conditions and dates, use a single batch. Separate campaigns with different audiences or expiry dates. A prefix helps you recognise the batch but does not restrict who can redeem a code.",
      "Give the batch a name you will recognise months later. Write the channel, quantity and expiry date on the print order. Wait until the app confirms creation and the number of unique exported codes matches the intended print run.",
      "Request a proof using the first and last data rows. Check hyphens, leading zeroes and characters that look similar in the chosen font. If you redeemed a code in a completed test order, remove it from the print file and account for the missing voucher."
    ]
  },
  "csv": {
    "title": "Reconcile three CSV files",
    "steps": [
      "Export the full batch first. Then export redeemed and unused codes separately. Clear any search term before each filtered export if you want all rows for that status. A leftover search can easily make the totals look wrong.",
      "Compare unique entries in the code column with the number of data rows, excluding the header. Look up every entry from the complete file in the other two. At a single point in time, each code should belong to exactly one status.",
      "An order placed between downloads can cause discrepancies. Refresh the list and repeat during a quieter period. Keep the date, time and filters alongside the file you actually use for distribution."
    ]
  },
  "products": {
    "title": "Decide between individual products and a collection",
    "steps": [
      "Select products for a fixed list such as three backpacks on clearance. For a changing seasonal range, consider a collection instead. Check the variants included with the selected products.",
      "Find an eligible item and an excluded one with similar prices. Swap them while keeping enough other eligible merchandise to meet any minimum. The discount should follow the selected product line.",
      "Add both items together. For a fixed amount, check how the discount is shared across qualifying lines. Then remove all eligible items. The excluded product left in the basket should receive neither the item discount nor any shipping benefit tied to the selection."
    ]
  },
  "newsletter": {
    "title": "Keep code assignments intact on a resend",
    "steps": [
      "Create a working copy with two essential columns, a stable contact ID and the assigned code. Sort whole rows. Sorting the code column alone can separate recipients from the codes they already received.",
      "Preview the template with one populated field and one empty field. Decide whether to hold messages with missing values or use alternative copy. Check that the code in the button link matches the code in the email body.",
      "Send a reminder to the same internal test address. It should reuse the original assignment. If the first email bounced, check whether the original code is still valid before assigning a replacement."
    ]
  },
  "customers": {
    "title": "Limit a goodwill offer to the right person",
    "steps": [
      "Choose a specific profile for a one-off apology. Use a segment for an ongoing group offer where membership changes over time. Check whether more than one selected segment includes the same person.",
      "If profiles share a name, confirm the record in Shopify before selecting it. Choose a neutral code with no personal details. Restrict the discount itself so forwarding the message does not give a different shopper access.",
      "For a single redemption, set a suitable expiry date and a total limit of one. Test the intended profile and then switch to an excluded profile before sending the message. Compare both without completing the purchase."
    ]
  },
  "limits": {
    "title": "Match the limit to what is in short supply",
    "steps": [
      "A single prize needs a total limit of one. For the first 100 customers, combine a total limit with one use per customer. Decide what should happen when the same person returns before you publish the terms.",
      "To reserve one opportunity for each recipient, issue separate single-use codes and keep the assignment list. A redemption status tells you that the code was used. It cannot tell you who was meant to receive it.",
      "Test the limit with a completed test order. Entering a code in the basket only confirms current eligibility. Start a fresh checkout after the order and try the same code again to check that reuse is blocked."
    ]
  },
  "creator": {
    "title": "Give each partner a short campaign brief",
    "steps": [
      "Include the exact code, eligible collection, dates with time zone and shipping exceptions. Give an example of a qualifying purchase and one that just misses the threshold. This helps the partner answer questions consistently.",
      "Use one shared code per creator for a public post. Choose a separate batch for a limited giveaway to selected members. Use distinctive prefixes if you plan to reconcile data manually.",
      "Agree on a reporting window and record when each post went live. If one partner posts two days later, compare equal periods and record how many codes actually reached recipients."
    ]
  },
  "schedule": {
    "title": "Specify the last valid minute",
    "steps": [
      "Describe the end of the offer from a shopper’s perspective. If it runs through Sunday at 23:59, the first excluded instant is Monday at 00:00. Check both times against the store’s time zone.",
      "Review active and scheduled offers together. A daily email and a weekend promotion can overlap for just a minute. Check the saved start and end dates of each campaign before announcing a changeover.",
      "Try the same products just before and after the boundary. Refresh checkout between attempts. A browser tab left open can still show a price calculated before the campaign expired."
    ]
  },
  "debug": {
    "title": "Confirm the cause with a controlled test",
    "steps": [
      "If the code is rejected immediately, compare it character by character with the one in the admin. Check the store time zone, start date, end date and remaining uses. A scheduled discount can appear in the list before customers can redeem it.",
      "If the code is accepted but the amount looks wrong, remove excluded items. Work out the base for the percentage. A €6 discount on an €80 basket can be correct if only €60 qualifies for 10% off.",
      "Add the removed items and any other codes back one at a time. If a second code triggers the problem, check combinations in both discounts. If changing the address affects the result, check the shipping zone and its rates. Record the smallest basket that reproduces the problem."
    ]
  },
  "stack": {
    "title": "Check the discount classes in both directions",
    "steps": [
      "List whether each discount applies to products, the order or shipping. A combo can involve several classes. Check whether the second discount accepts the relevant classes, then open the first and check the reverse direction.",
      "Try each code on its own with the same basket. Record individual product prices and shipping after each attempt. If one already fails in isolation, check eligibility before changing the combination settings.",
      "Apply both together and look for automatic promotions already in effect. Check whether the second discount applies to the items or the reduced subtotal. When the calculation bases differ, the combined savings may differ from the sum of the two separate tests."
    ]
  }
};
