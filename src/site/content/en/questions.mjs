export default {
  "code": [
    {
      "q": "Does the shopper need two codes?",
      "a": "One DealDuo combo code triggers both benefits when their respective conditions are met."
    },
    {
      "q": "Is a fixed amount taken off each unit?",
      "a": "The example takes €10 off the order once, even with two backpacks."
    },
    {
      "q": "When is automatic free shipping enough?",
      "a": "Use it when shoppers without the campaign code should also qualify at the threshold."
    }
  ],
  "help": [
    {
      "q": "Why is there no quote before the address?",
      "a": "Available rates depend on the delivery zone. Enter the complete shipping address first."
    },
    {
      "q": "What can I learn by removing the code?",
      "a": "If the rate is still missing, check the shipping profile, weight and stock."
    },
    {
      "q": "Why does a second item change the options?",
      "a": "It may use a different shipping profile or push the parcel into another weight band."
    }
  ],
  "express": [
    {
      "q": "How do I keep express delivery paid?",
      "a": "Select the standard service by name and test an address where only express is offered."
    },
    {
      "q": "Does a rate exactly at the cap qualify?",
      "a": "Yes. A €5 rate qualifies under a €5 cap."
    },
    {
      "q": "Will a €6 rate get €5 off?",
      "a": "No. A rate above the €5 cap still costs the full €6."
    }
  ],
  "margin": [
    {
      "q": "Which expenses belong in the calculation?",
      "a": "Include postage, packaging and the cost of packing each order."
    },
    {
      "q": "What if I need a second parcel?",
      "a": "Recalculate with the cost of both parcels. The extra item may not cover the extra postage."
    },
    {
      "q": "What does a negative remaining margin mean?",
      "a": "Under these assumptions, a larger basket cannot cover fixed costs. Reduce the discount or change the product mix."
    }
  ],
  "welcome": [
    {
      "q": "How do I find profiles with no orders?",
      "a": "Filter Shopify customers by zero orders and review the segment members."
    },
    {
      "q": "Does one use per customer mean first order only?",
      "a": "No. A returning customer could still be using this code for the first time."
    },
    {
      "q": "How should I test guest checkout?",
      "a": "Try a new contact address separately from an existing account with no purchases."
    }
  ],
  "link": [
    {
      "q": "Where does the code go in the link?",
      "a": "Immediately after /discount/. The redirect parameter holds the destination."
    },
    {
      "q": "How do I test the redirect?",
      "a": "Open the final email in a fresh session and check the discount at checkout."
    },
    {
      "q": "Should I also display the code as text?",
      "a": "Yes, it helps shoppers who continue on a different device."
    }
  ],
  "bulk": [
    {
      "q": "Can I split 1,500 codes?",
      "a": "Yes. Create batches of 1,000 and 500 with matching rules."
    },
    {
      "q": "How do I recover an interrupted batch?",
      "a": "Open the existing batch, refresh its status and resume if necessary."
    },
    {
      "q": "How many codes can I print?",
      "a": "Use confirmed, unassigned codes only. Exclude reservations and test redemptions."
    }
  ],
  "csv": [
    {
      "q": "Does the export include just the current page?",
      "a": "The export includes every result matching the active search and filters."
    },
    {
      "q": "How do I keep leading zeroes?",
      "a": "Import the code column as text before your spreadsheet converts numbers."
    },
    {
      "q": "Why are rows missing from the full export?",
      "a": "Clear the search and status filter and refresh the batch before exporting again."
    }
  ],
  "products": [
    {
      "q": "Do excluded products count towards the minimum?",
      "a": "Only the value of selected items before the discount counts."
    },
    {
      "q": "How many collections can I select?",
      "a": "Up to 100. A product only needs to belong to one selected collection."
    },
    {
      "q": "Does selecting a product include its variants?",
      "a": "Yes, all variants of that product are included."
    }
  ],
  "newsletter": [
    {
      "q": "Can a reminder reuse the same code?",
      "a": "Yes. Keep the original assignment and account for codes already redeemed."
    },
    {
      "q": "Which field connects codes to my mailing list?",
      "a": "Map each stable contact ID to exactly one code."
    },
    {
      "q": "What should I check before sending to everyone?",
      "a": "Use two test recipients and compare each displayed code with its link."
    }
  ],
  "customers": [
    {
      "q": "What if two customers share a name?",
      "a": "Check the customer record in Shopify before saving the discount."
    },
    {
      "q": "Must a customer belong to every segment?",
      "a": "Membership in any one selected segment qualifies."
    },
    {
      "q": "Does a draft remember individual customers?",
      "a": "Select them again after opening the draft."
    }
  ],
  "limits": [
    {
      "q": "How do I cap the offer at 100 orders?",
      "a": "Set the total usage limit on a shared code to 100."
    },
    {
      "q": "Can one person redeem two codes from a batch?",
      "a": "Yes, on separate orders with different valid codes."
    },
    {
      "q": "When can I test the reuse restriction?",
      "a": "Complete a test order and try the same code in a new checkout."
    }
  ],
  "creator": [
    {
      "q": "When should I give a creator one shared code?",
      "a": "A distinct shared code per partner often works well for a public post."
    },
    {
      "q": "How do I calculate redemption rate?",
      "a": "Divide redemptions by codes actually distributed and multiply by 100."
    },
    {
      "q": "How can I compare different launch dates?",
      "a": "Compare the first seven days after each post, for example."
    }
  ],
  "schedule": [
    {
      "q": "How do I include all of Sunday?",
      "a": "Set the end to Monday at 00:00 in the store’s time zone."
    },
    {
      "q": "Can one campaign start as another ends?",
      "a": "Yes, the next offer can start at the previous offer’s end time."
    },
    {
      "q": "How can I stop an offer early?",
      "a": "Set the end time to now and save the change."
    }
  ],
  "debug": [
    {
      "q": "Why are the savings short by exactly the shipping charge?",
      "a": "Check the selected delivery method and the free shipping threshold."
    },
    {
      "q": "Why did I save €6 instead of €8?",
      "a": "At 10% off €60 of eligible items, you save €6 even if the whole basket is worth €80."
    },
    {
      "q": "What should I send to support?",
      "a": "Include the rate, time and totals before and after the discount. Hide personal details and valid codes."
    }
  ],
  "stack": [
    {
      "q": "Where do I allow stacking?",
      "a": "Check the permitted discount classes on both offers."
    },
    {
      "q": "Why does the combination fail for just one profile?",
      "a": "One offer may be restricted to a particular customer segment."
    },
    {
      "q": "Can an automatic discount affect the result?",
      "a": "Yes. Check which discounts already apply before entering either code."
    }
  ]
};
