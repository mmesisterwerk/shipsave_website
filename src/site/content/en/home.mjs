export const home = {
  locale:"en-US", currency:"USD", cart:"Subtotal", discount:"Discount", standard:"Standard shipping", total:"Total",
  saved:"You save", preview:"Checkout example", offer:"10% off + free shipping",
  meta:{title:"Shopify discount code with free shipping",description:"DealDuo is a Shopify app in development for order discounts and free shipping with one code. Compare standard and express in the free calculator."},
  hero:{
    eyebrow:"Shopify discount code with free shipping",
    title:"**One code.** **Two benefits.**",
    lead:"With DealDuo, your Shopify customers will be able to enter one code for an order discount and free shipping. The app is in development. You can try the offer in the free calculator today.",
    ctaPrimary:"Try calculator",ctaSecondary:"How it works",trustLabel:"DealDuo highlights",
    trust:["Percentage or fixed amount","Four shipping rules","Free at launch"]
  },
  example:{title:"How much does DUO10 save?",badge:"On an $80 order, customers save $8 on the items and $4.90 on shipping.",before:{label:"Without a code"},after:{label:"With DUO10"}},
  check:{title:"Try your promotion",lead:"Change the subtotal, discount or shipping rates to compare both totals instantly."},
  calc:{
    minimum:"Minimum spend",type:"Discount type",percent:"Percentage",fixed:"Fixed amount",shipping:"Free shipping for",
    modes:["Standard only","Cheapest rate","Rates up to a limit","All rates"],cap:"Rate limit",
    below:"Below the minimum spend.",invalid:"Check the values. Discounts must be positive and percentages cannot exceed 100%.",
    standard:"Total with standard",express:"Total with express",note:"One shipment, excluding taxes and other discounts. Your inputs stay in this browser. The calculator does not create a Shopify code.",
    reset:"Reset example",noscript:"Enable JavaScript to use the calculator."
  },
  benefits:{title:"What should your code do?",lead:"Make the offer in your email match the price at checkout.",items:[
    {icon:"copy",title:"One code to remember",text:"Put DUO10 in your email. Customers can claim both benefits without hunting for a second code."},
    {icon:"gear",title:"Keep express paid",text:"Choose standard shipping by name to keep charging for faster delivery."},
    {icon:"eye",title:"Check the threshold",text:"Try $59.99 and $60 with a $60 minimum. See exactly when the offer kicks in."}
  ]},
  process:{title:"How DealDuo works",lead:"Here’s the workflow we’re building for your Shopify admin.",steps:[
    {icon:"code",title:"Set your code",text:"Name the promotion and choose a percentage or a fixed amount, such as 10% or $8 off the entire order."},
    {icon:"layers",title:"Choose shipping rates",text:"Pick specific rates, the cheapest option, rates up to a price limit or all shipping methods."},
    {icon:"check",title:"Review and share",text:"Compare the totals in the preview. Save your promotion and share the code or discount link."}
  ]},
  pricing: { title: "How much does DealDuo cost?" },
  faq:{title:"Frequently asked questions",lead:"What to know before planning a promotion.",items:[
    {q:"Can I install DealDuo today?",a:"The app is still in development. You can already use the calculator for free without signing in."},
    {q:"Does the calculator create a real Shopify discount code?",a:"No. DUO10 is an example. The calculator compares totals in your browser without accessing your store or changing any Shopify discounts or shipping rates."},
    {q:"Can I take a fixed amount off instead of a percentage?",a:"Yes. Select “Fixed amount” in the calculator. On an $80 order, $8 off and 10% off give the same total. On a $100 order, 10% saves the customer $2 more. Shipping is calculated separately."},
    {q:"How much does a customer save with both benefits?",a:"On an $80 order, 10% off saves $8. Waiving the $4.90 standard shipping fee brings the total down from $84.90 to $72. That’s $12.90 in savings."},
    {q:"Can Shopify combine discounts on its own?",a:"Yes. Shopify can combine compatible order and shipping discounts. DealDuo is being built so customers can claim both with a single code."},
    {q:"Will DealDuo offer free shipping without a code?",a:"No. Customers enter the code or follow a discount link. Automatic promotions are outside the first release."}
  ],technical:{title:"Shipping and eligibility",items:[
    {q:"When is the minimum spend checked?",a:"We use the subtotal before the DealDuo discount. With a $60 minimum, a $60 basket still qualifies after 10% comes off."},
    {q:"How do I keep express delivery paid when standard shipping is free?",a:"Select “Standard only” in the calculator. With “Cheapest rate”, express can also be free if it costs less or both rates are equal."},
    {q:"What happens just below the minimum spend?",a:"With a $60 minimum, a $59.99 basket gets neither benefit in the calculator. Add $4.90 shipping and the total is $64.89."},
    {q:"Will the preview always match Shopify checkout?",a:"The calculator models one shipment without taxes or other discounts. Split shipments or overlapping offers can change the total. Test the basket with a complete delivery address in your store."},
    {q:"What happens if express exceeds the limit?",a:"With a $5 cap, standard shipping at $4.90 becomes free. Express stays at $12.90. The customer still gets the order discount."},
    {q:"What if a rate is missing?",a:"Enter a complete delivery address first. Check that the shipping zone offers the rate and that its name matches your selected rule."}
  ]}},
  cta:{title:"What will your customers pay with the code?",text:"Compare a fixed amount with a percentage and check both shipping options.",button:"Calculate totals",secondary:"Read the guides",betaNote:"No sign-in or store access required."}
};
