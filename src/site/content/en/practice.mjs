export default {
  "code": {
    "title": "What happens if the shopper forgets the code?",
    "text": "Start with that question before choosing how to build the promotion. If everyone spending €60 should get free shipping, an automatic shipping discount and a separate newsletter code can work well. If shipping is a reward for subscribers, the same setup would give it to other visitors too. Record both delivery prices without a code before testing your offer. In our test store, a €60 item qualified for 10% off. Only one selected rate was free. The €6 item saving stayed in place when we switched to express.",
    "q": "Why does switching to express cost more than the usual difference between rates?",
    "answer": "The entire standard shipping charge was waived. When the shopper switches, the full express price applies unless you have another eligible offer. Tell customers which service is free before they choose delivery.",
    "focus": {
      "title": "When is €10 worth more than 10%?",
      "body": [
        "Compare two offers with the same free delivery service. One takes €10 off the entire order and the other takes 10% off the goods. For €60 of goods, the fixed discount brings the total to €50 and the percentage brings it to €54. The customer is €4 better off with the fixed amount.",
        "At €100 both offers are worth the same. At €150 the percentage discount is already worth €15. Find the crossover by dividing the fixed discount by the rate as a decimal. Here €10 divided by 0.10 gives €100. Identical shipping savings do not change that point.",
        "For a high-priced range, a fixed order discount makes the campaign cost easier to predict. Try two units and check that the €10 comes off only once. Include the postage you pay in your budget using the [minimum spend calculation](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Find the exact name of a calculated rate",
    "text": "Our first checkout offered no DHL rate at all. We tested again with stock at a shipping location that had a complete address. A €100 item then had a live rate of €6.49. With €10 off the item and shipping still payable, the total was €96.49. Between tests we removed the code and made sure the price returned to €106.49. Only then did we change the shipping rule.",
    "q": "Should I include the carrier name shown above the service?",
    "answer": "Start with the service name in shipping settings. In this test, “DHL Paket” worked. Copying the longer heading “DHL Germany DHL Paket” left the shipping charge intact. Check again with an address served by the carrier."
  },
  "express": {
    "title": "Compare four rules on the same cart",
    "text": "At €80 with 10% off, the goods cost €72. First, standard shipping costs €4.90 and express costs €12.90. Next, standard costs €6 and a local express courier charges €5. The table shows which rate becomes free. A price cap makes sense if you have a strict delivery budget. Choose a named rate if your promise is specifically about delivery speed.",
    "q": "What if two rates share the lowest price?",
    "answer": "Both meet the price condition in this example. If only one should be free, select that service by name. Check again when a carrier renames or reprices a service."
  },
  "margin": {
    "title": "What a larger parcel does to your threshold",
    "text": "Repeat the calculation for the next parcel size. With a 40% margin, a 10% discount and a target contribution of €13, only 30 cents of each extra euro remain to cover postage. An extra €3 in delivery costs raises the required order value by €10. Round the threshold up at the end of the calculation. A small shortfall can add up across hundreds of orders.",
    "q": "Can I use the shipping price displayed at checkout?",
    "answer": "Only if it reflects your actual costs. Shoppers save the rate you waive. Your business pays the carrier, packaging and any other costs that arise for each order."
  },
  "welcome": {
    "title": "Test the move from new to returning customer",
    "text": "Use one profile without orders and another with an order history. Record which profile checkout actually recognises. Then switch profiles without changing the cart. Watch whether the discount disappears. Testing one change at a time makes mistakes easier to spot. The table shows the intended result for €80 of goods, 10% off and €4.90 standard shipping.",
    "q": "Is a new subscriber necessarily a new customer?",
    "answer": "Returning customers can join the mailing list for the first time. Decide whether the offer rewards a signup or a first order, then inspect the membership of the corresponding Shopify segment."
  },
  "link": {
    "title": "Test the link in three separate stages",
    "text": "A click only tells you whether the destination loads. Next, check that the chosen product variant qualifies. Finally, compare the checkout total against entering the code by hand in a fresh session. If manual entry works, inspect the address after your email platform has finished redirecting. Make sure the query after the question mark is intact.",
    "q": "Why avoid a real single-use code in a public example?",
    "answer": "Anyone can copy or forward a link. With a batch, each recipient’s link must include their assigned code. Use a deliberately invalid sample in public screenshots and instructions."
  },
  "bulk": {
    "title": "What happens if generation stops at 251 codes?",
    "text": "We tested four separate batches. Two contained 1,000 codes each, the smaller ones 251 and 252. We left the app while the last batch was being created. On reopening it, Shopify had confirmed 251 of 252 codes. Copying and exporting were unavailable. After the waiting period, we resumed that same batch. The final file contained exactly 252 distinct codes. There was no need to create a second offer. The table shows the results after one simulated order in each large batch.",
    "q": "Why do 1,000 codes occupy one row in the overview?",
    "answer": "The batch shares its dates, audience and discount. Open that row to see the individual codes. If two audiences need different amounts or expiry dates, give each group a separate offer.",
    "focus": {
      "title": "How many codes are still yours to distribute?",
      "body": [
        "Imagine you create 1,000 unique codes, put 600 in outgoing parcels and email 150 different codes. The overview shows 120 redemptions and 880 unused codes. How many cards can you print for a trade fair?",
        "**At most 250.** You have already assigned 750 of the original 1,000. Of the 880 unused codes, 630 are in someone’s hands but have yet to be redeemed. Printing all unused codes would leave some customers holding the same code. Only the first to redeem it would get the offer.",
        "Compare the [full CSV export](guide:csv) with both distribution lists using the entire code as the key. Set aside deliveries with an uncertain outcome. Reserve the trade fair codes when you hand the file to the printer. If someone later redeems a code sent by email, the redemption count changes but the number of cards available for the fair stays the same."
      ]
    }
  },
  "csv": {
    "title": "How to check an export for missing codes",
    "text": "For each large batch in the test store, we downloaded a file before redemption, then a complete file and two status exports afterwards. Each small batch added a complete export. All ten app downloads used UTF-8 and semicolon separators. The columns hold the code, status and redemption count. The website demo uses sample data. Use the actual app file for an import. The table shows both large batches after one simulated order each.",
    "q": "Why did everything land in one column?",
    "answer": "Import the file as delimited text in your spreadsheet. Select UTF-8 and the separator visible in the first line. Import the code column as text, check one row and only then save."
  },
  "products": {
    "title": "Which subtotal unlocks free shipping?",
    "text": "In our test the selected item cost €60 and an excluded accessory cost €24.90. The cart total was €84.90, yet it was €20 short of the €80 shipping threshold. A second eligible unit unlocked delivery. The discount on goods was 10% from €60. The table shows actual totals for express delivery normally priced at €9.99.",
    "q": "What changes with the stricter rule?",
    "answer": "One excluded item blocks free shipping even when the remaining goods meet the threshold. In our test the eligible item still received its discount."
  },
  "newsletter": {
    "title": "Which subscribers need a new code?",
    "text": "Imagine 500 signups. Removing 20 duplicates leaves 480 people. Of those, 30 already have a valid code for the campaign. You need 450 new assignments. Track the internal contact ID, code and send date in your mailing system. The app export contains no recipient details. Verify the setup with two different test recipients before sending to the full list.",
    "q": "What should I do with a blank code field?",
    "answer": "Hold that message and check the assignment. A public fallback code in the email template defeats the purpose of issuing individual codes and can be passed around."
  },
  "customers": {
    "title": "Verify customer selection with two profiles",
    "text": "In the test store we used two synthetic profiles, €60 of goods and €4.99 shipping. The selected customer received €7 off. We first chose profile B, switched to a segment containing only A and finally switched back to B. The totals followed the selected profile each time. We did not have to complete an order.",
    "q": "What if I later revoke customer access?",
    "answer": "The saved restriction continued to apply at checkout in our test. The editor asked for read access to reopen the restricted offer. We could still open a promotion for everyone."
  },
  "limits": {
    "title": "Once per code or once per person?",
    "text": "Two people share a public code. With a total limit of one, the first completed order uses up the discount. With a per-customer limit, each can order. In a batch, each person gets a different code. Someone holding two valid codes can use them on successive orders. Before printing, decide whether to limit the number of cards, orders or shoppers.",
    "q": "How can checkout reject a code when the counter still says zero?",
    "answer": "Our simulated order blocked reuse before the admin count changed. A different unused code from the same batch still worked. We refreshed the overview later to reconcile it with the export."
  },
  "creator": {
    "title": "Compare redemptions with actual distribution",
    "text": "One creator hands out 200 individual codes and another distributes 80. The first gets 30 redemptions and the second gets 20. The first leads on volume, but the second achieves 25% versus 15% of distributed codes. That comparison requires a count of the codes actually sent. You rarely know how many people received a publicly posted code.",
    "q": "Can I calculate commission directly from redemptions?",
    "answer": "Check the agreement first. Redemption alone does not tell you whether the order was later cancelled or returned. Reconcile eligible orders before settling commission."
  },
  "schedule": {
    "title": "Schedule two campaigns back to back",
    "text": "Use the shop’s local time. Set the end of the first promotion before choosing the start of the second. Treat the end as the first instant the old code should stop working. The table assumes a Saturday handover at 10 am for two single-code DealDuo offers. A promotion without an end can overlap one scheduled weeks later.",
    "q": "What should I check when the clocks change?",
    "answer": "In autumn a local time can occur twice. Check the UTC offset. A spring transition can skip an hour entirely. Where possible, schedule your launch at an unambiguous time."
  },
  "debug": {
    "title": "What the total reveals about a failed discount",
    "text": "Build a control cart with €80 in eligible items, €4.90 standard shipping and no other offers. You expect 10% off and free standard delivery. The final amount now gives you a clue about which benefit is missing. This table is a calculation for that specific setup. Recalculate the expected totals when other discounts, taxes or shipping options enter the picture.",
    "q": "When should I issue a replacement code?",
    "answer": "First check whether the original was saved, used or scheduled for later. A different code name will not fix a customer restriction or a threshold the cart cannot reach.",
    "focus": {
      "title": "What does the checkout total tell you?",
      "body": [
        "Take €80 of goods and €4.90 shipping. A total of €84.90 means neither benefit applied. At **€76.90**, the €8 discount has already come off. Leave the percentage alone and check the delivery method, destination and minimum spend for free shipping.",
        "At **€80** only the shipping fee has disappeared in this example. Remove the code and watch that fee. If it stays at zero, the store may already offer free delivery. Try a paid rate. Even a total of €72 needs a control test to confirm that both benefits disappear when you remove the code.",
        "If you need help, note the time and time zone, eligible and excluded amounts, delivery country, exact service name and totals before and after applying the code. Crop personal details and valid single-use codes out of screenshots. If other offers are active, include the results of [testing each discount separately and together](guide:stack)."
      ]
    }
  },
  "stack": {
    "title": "Separate a combination conflict from an audience restriction",
    "text": "We configured two compatible order discounts in a Shopify test store. One was reserved for a customer segment. The eligible profile paid €49.99 at checkout. Switching to an excluded profile removed exactly €5 of savings. The offer available to everyone stayed active. This result points to eligibility. Keep the cart unchanged and switch only the profile before editing combination settings.",
    "q": "Can I add a second shipping discount to a combo code?",
    "answer": "Only one shipping discount can apply to an order. To add another discount on goods, verify that it accepts every relevant discount class in the combo code and that the combo allows it in return."
  }
};
export const hints = {
  "ifRejected": "If Shopify rejects some codes",
  "switchPlan": "When switching to Free",
  "ending": "Ending the offer",
  "clock": "A clock change can skip an hour or repeat it. Check the UTC offset when choosing the time."
};
