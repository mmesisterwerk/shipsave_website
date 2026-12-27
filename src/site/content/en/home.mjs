export const home = {
  locale:"en-US", currency:"USD", cart:"Subtotal", discount:"Discount", standard:"Standard shipping", total:"Total",
  saved:"You save", preview:"Checkout example", offer:"10% off + free shipping",
  meta:{title:"Shopify discount code with free shipping",description:"Combine a percentage or fixed amount off with free shipping in one Shopify code. Compare standard and express totals with the free DealDuo calculator."},
  hero:{
    eyebrow:"Shopify discount code with free shipping",
    title:"**One code.** **Two benefits.**",
    lead:"Give customers money off their order and free shipping with the same code. You decide whether express delivery still costs extra.",
    ctaPrimary:"Try calculator",ctaSecondary:"How it works",trustLabel:"DealDuo highlights",
    trust:["Percentage or fixed amount","Four shipping rules","Free at launch"]
  },
  example:{title:"How much does DUO10 save?",badge:"On an $80 order, customers save $8 on the items and $4.90 on shipping.",before:{label:"Without a code"},after:{label:"With DUO10"}},
  check:{title:"Try your promotion",lead:"Change the subtotal, discount or shipping rates to compare both totals instantly."},
  calc:{
    minimum:"Minimum spend",type:"Discount type",percent:"Percentage",fixed:"Fixed amount",shipping:"Free shipping for",
    modes:["Standard only","Cheapest rate","Rates up to a limit","All rates"],cap:"Rate limit",
    below:"Below the minimum spend. Neither benefit applies.",invalid:"Check the values. Discounts must be positive and percentages cannot exceed 100%.",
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
  pricing:{title:"How much does DealDuo cost?",lead:"All features will be free at launch.",plans:[{
    status:"In development",statusKind:"planned",highlight:true,name:"DealDuo",price:"$0",text:"No monthly subscription or redemption fees.",
    features:["Percentage or fixed amount off plus free shipping","Minimum spend and usage limits","Shipping comparison preview"],cta:"Try the calculator",ctaHref:"#check"
  }]},
  faq:{title:"Frequently asked questions",lead:"What to know before planning a promotion.",items:[
    {q:"Can I install DealDuo today?",a:"The app is still in development. You can already use the calculator for free without signing in."},
    {q:"Can Shopify combine discounts on its own?",a:"Yes. You can combine compatible order and shipping discounts. DealDuo puts both benefits behind a single discount code."},
    {q:"Does shipping become free without a code?",a:"No. Customers enter the code or follow a discount link. Automatic promotions are outside the first release."}
  ],technical:{title:"Shipping and eligibility",items:[
    {q:"When is the minimum spend checked?",a:"We use the subtotal before the DealDuo discount. With a $60 minimum, a $60 basket still qualifies after 10% comes off."},
    {q:"What happens if express exceeds the limit?",a:"With a $5 cap, standard shipping at $4.90 becomes free. Express stays at $12.90. The customer still gets the order discount."},
    {q:"What if a rate is missing?",a:"Enter a complete delivery address first. Check that the shipping zone offers the rate and that its name matches your selected rule."}
  ]}},
  cta:{title:"What will your offer cost?",text:"Compare a fixed amount with a percentage and check both shipping options.",button:"Calculate totals",secondary:"Read the guides",betaNote:"No sign-in or store access required."}
};
