export const guideIndex = {
  meta:{title:"Shopify guides for bulk codes and free shipping",description:"Learn when to share a single code, how to create unique discount codes in bulk, export a CSV for your newsletter and test free shipping."},
  title:"Shopify discount codes, bulk codes and shipping",lead:"Learn when to share a single code, how to create unique discount codes in bulk, export a CSV for your newsletter and test free shipping.",
  cta:{title:"Try a sample order",text:"Compare the effect of your code on standard and express delivery."}
};
export const guides = [
  {
    key:"code",slug:"shopify-discount-code-free-shipping",icon:"copy",kicker:"Combining discounts",
    title:"One Shopify code for money off and free shipping",metaTitle:"Combine Shopify discounts and free shipping",
    description:"When do two Shopify discounts work together? Learn when to use a single code for free shipping and money off, with a worked checkout example.",
    teaser:"Learn when Shopify’s built-in combinations fit your email campaign and when a single app discount helps.",
    datePublished:"2026-12-27",readingMinutes:2,
    summary:["Automatic free shipping can apply without the email code.","One combined code links both savings to the same entry."],
    sections:[
      {title:"Who should get free shipping?",body:["Suppose every customer spending $60 should get free shipping, while newsletter subscribers get an extra 10% off. You can set up automatic free shipping and an order discount code in Shopify. Enable the appropriate combination on both discounts, then check the result at checkout.","If free shipping should be exclusive to DUO10, start by placing an order **without the code**. If shipping is already free, customers outside the campaign can claim that benefit too."]},
      {title:"Tie both savings to the same code",body:["An app discount can put multiple savings behind a single code. In DealDuo, you choose the order discount and the eligible shipping rates. Customers enter the code once. Their shipping choice determines whether delivery is free.","On an $80 order, 10% off saves $8. Waiving the $4.90 standard shipping fee takes the total savings to $12.90. If only standard qualifies, choosing $12.90 express delivery brings the total to $84.90 with the same code."]},
      {title:"Write the offer for your email",body:["“Use DUO10 for 10% off orders of $60 or more plus free standard shipping. Express excluded.” Add the dates and usage limits. Check the [calculator](/en/#check) to make sure your totals match the offer."]}
    ],
    sources:[{label:"Shopify Help Center on combining discounts",href:"https://help.shopify.com/en/manual/discounts/discount-combinations"}]
  },
  {
    key:"help",slug:"troubleshoot-free-shipping",icon:"search",kicker:"Checkout help",
    title:"Why is checkout still charging for shipping?",metaTitle:"Troubleshoot Shopify free shipping",
    description:"Check the address, subtotal, rate names and price limits when your Shopify discount code reduces an order but delivery still costs extra.",
    teaser:"A quick test plan for missing shipping options, minimum spend and express charges.",
    datePublished:"2026-12-27",readingMinutes:1,
    sections:[
      {title:"Check the destination and rate name",body:["Use a physical item and a complete delivery address so the checkout can show rates for that zone. Compare the displayed name with your selection. “DHL Standard” and “Standard” can be different rates."]},
      {title:"Test both sides of the threshold",body:["Set a $60 minimum. At $59.99 neither benefit applies. At $60 a 10% discount brings the subtotal to $54. With eligible standard shipping, that is also the final price.","A $5 shipping limit waives a $5 rate in full. At $5.01 the customer pays the entire shipping charge."]},
      {title:"Isolate express rates and other offers",body:["If express is the only service available, it is also the cheapest. Choose standard by name if you always want to charge for express.","Remove other codes and test in the store currency. For split shipments, check each package separately. [Contact us](/en/contact/) with amounts and rate names if you need help. Leave out customer details."]}
    ]
  }
];
