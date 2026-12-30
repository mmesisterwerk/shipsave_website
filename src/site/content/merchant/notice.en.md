# DealDuo app privacy notice

How DealDuo uses information in Shopify, who can access it and how to exercise your rights.

## Who is responsible for my data?

DealDuo is provided by **Jonas Dierenbach, trading as boncici ecom**, Mareschstr. 12, 12055 Berlin, Germany. You can contact us at hi@deal-duo.com.

If you shop at a store using DealDuo, the store decides which discounts to offer and who qualifies. We process customer data on the store’s behalf and follow its instructions when setting up and applying those rules. Please contact the store first about an order, a discount code or your customer information. The store can involve us in handling your request.

We act as a controller when managing our own contracts, app subscriptions, support correspondence and service security. If a merchant provides customer information for troubleshooting on its behalf, we handle that information under the merchant’s instructions. This notice covers the app embedded in Shopify. Separate information applies to our public website and discount calculator.

## What information does DealDuo process?

**Agreement records.** The [terms of use including the DPA](/en/data-processing-agreement/) apply when you install or use DealDuo. To identify the version made available, we record a pseudonymous store identifier, version, document checksum, environment and the time of the first authenticated request for that version in our EU database. This record contains no account identifier and does not establish personal acceptance. For existing version 1.1 agreements, we retain earlier receipts separately with pseudonymous store and account identifiers, timestamp, language, version, checksum and test indicator. We remove both types of records when processing an uninstall or store erasure, subject to the statutory retention requirements below.

**Your store and sign-in.** Shopify provides information about the store, the signed-in session and the user’s language. This includes the store domain, currency, time zone, technical settings and a Shopify user identifier. For some subscription actions, we check whether the signed-in account belongs to the store owner. Shopify issues time-limited access credentials. DealDuo does not ask for your Shopify password.

**Discounts and batches of codes.** To create, update and monitor promotions, the app processes titles, codes, discount values, start and end dates, limits, eligibility rules, status and redemption counts reported by Shopify. Shopify stores the discount settings, batches of codes and selected customer or segment IDs. Please use neutral titles and codes. Even a code without a name may be personal data if you link it to an individual. A CSV export includes codes, status and redemption counts. You control access to the downloaded file and decide when to delete it. Discount history can show the time, action, fields changed and available information about the editor. Discount links and QR codes include the code and, where selected, the destination. Anyone with the link can read this information.

For large batches, we temporarily store the CSV in encrypted parts so you can download it without querying every code again. Automatic cleanup is scheduled after 24 hours. You are responsible for downloaded copies.

**Analytics.** The live view reads redemption counts and promotion sales figures reported by Shopify. When you first open analytics on a plan with history, we start taking regular snapshots. We keep an encrypted access token to do this while you are offline. We store two sets of counters with discount IDs and up to 90 daily totals per store. These records exclude customer names and order items. The analytics CSV contains dates and redemption counts.

**Optional order analytics.** When you run an order report on Free or Pro, we read order IDs, timestamps, test and cancellation status, codes, discount amounts, payments and refunds from Shopify for the selected period. We check which orders relate to your DealDuo promotions. We do not request names or contact details for this report or retain the orders after processing. The CSV export contains daily totals.

**Internal notes.** Your team can save, edit or clear a note on a Shopify discount. Please leave out customer information. Notes are excluded from checkout, plan drafts and CSV downloads.

**Review requests.** We use the installation date and store the time of the most recent review request attempt with the app installation on Shopify. This limits how often we ask Shopify to display a review prompt. DealDuo does not store your rating or review through this feature. Browser storage remembers whether you have acknowledged the code backup notice for this store. You can clear this preference in your browser’s site data.

## Customer selection and checkout

**Optional selections.** You can offer a discount to all customers without using customer search. If you choose a specific audience and the required permissions are available, DealDuo looks up customer IDs, first and last names or segment IDs and names. The search terms you enter are also processed. The selection queries do not request customer email addresses, phone numbers or postal addresses. We strip individually selected customer IDs from the dedicated selection field before saving a draft during a plan change. You will need to select those customers again when you reopen the draft. Segment IDs may remain in the draft.

For product selection, the app may process product and collection IDs, titles and attributes relevant to eligibility. To display shipping rates, it can read shipping profiles, zones, markets, shipping methods, prices and price thresholds, depending on your store. The options available also depend on your Shopify user permissions. The preview can load product images and variant prices from your store. Shopify’s image delivery network receives connection details from your browser.

**If you revoke access to customers**, the app can no longer display or edit the affected audiences as before. Discount rules already saved in Shopify may continue to apply at checkout. To end a promotion, deactivate it in your discounts admin and check its status.

**Checkout.** Shopify runs the discount function. It uses the configured rules, cart lines, product and collection membership, amounts, currency, shipping country and available delivery options to calculate savings. The country code is the only part of the delivery address requested by the function. It receives no customer names or payment details. Shopify checks the eligibility and redemption rules you set. The editor preview uses sample values.

## Plans, support and privacy requests

**Plans and drafts.** When billing is enabled, DealDuo processes the billing currency, plan and subscription identifiers, prices, status, billing periods and choices you make when changing plans. You approve your subscription through Shopify. DealDuo does not need your card number. To handle scheduled plan changes when the admin is closed, the app may store encrypted offline credentials for your store. Saved drafts and plan change reviews are linked to your user account within that store.

**Technical data, support and privacy requests.** Loading the app involves technical data such as IP addresses, time of access, browser information, requested resources and error status. If you contact us, we process your contact details and message. Please avoid sending credentials, complete customer lists or unredacted order records. To process an access or deletion request, Shopify may also send us store and customer IDs, contact details such as an email address or phone number and order IDs. We use these details to handle the request.

## What are the legal grounds for processing?

The store determines the purposes and legal basis for processing its customers’ data on its behalf. A merchant granting app permissions does not amount to consent from the merchant’s customers.

When we act as a controller, we rely on the following grounds under the General Data Protection Regulation (GDPR).

- Where you are personally a party to the contract, we take steps at your request before entering into it and provide the service, billing and contractual support under Article 6(1)(b).
- For business contacts, general enquiries and service security, we rely on Article 6(1)(f). Our legitimate interests are working with merchants, responding to enquiries and preventing misuse and disruption. We balance these interests against your rights and interests.
- Where we must comply with legal obligations, such as responding to individuals exercising their rights or retaining mandatory business records, we rely on Article 6(1)(c) together with the applicable legal obligation.

The app needs the data required to sign you in and manage discounts. On all plans, Shopify asks at installation for permission to manage discounts and read shipping settings, markets, products, customers and orders. Order reports run only when you request them. Free covers the last 14 calendar days. Pro can cover your store’s full history where Shopify has approved access. For our own purposes, we do not make decisions about you based solely on automated processing that produce legal or similarly significant effects. We do not sell customer data obtained through Shopify or use it for our own advertising. Access to historical orders is also requested at installation. The app only queries orders for a report when you request it.

## Who receives the data?

Shopify provides the platform, authentication, discount management, checkout and billing. The app also loads technical resources from Shopify. Our service on Cloudflare forwards admin requests to Shopify. Cloudflare also processes encrypted case details and access logs. When billing is enabled, Cloudflare also processes store-specific application data. We provide support exclusively by email through Google Workspace. Within our business, access is limited to people responsible for the relevant task. We disclose data to public authorities if legally required.

**International processing.** We use Cloudflare, Inc. (USA) to operate the service and Google Cloud EMEA Limited (Ireland) for email support. The privacy case database is configured for the EU. App delivery, background services and support may also involve processing outside the EEA, particularly in the United States. Shopify processes information under its agreement with the store.

We rely on an applicable European Commission adequacy decision where available. For US recipients this requires certification covering the transfer. Otherwise we use EU standard contractual clauses and supplementary safeguards where necessary. See [Cloudflare](https://www.cloudflare.com/cloudflare-customer-dpa/) and [Google](https://cloud.google.com/terms/data-processing-addendum) for recipients and safeguards. You can request a copy of the applicable safeguards at the address above.

## How long do we keep data?

- Shopify manages the discounts created in your store and the conditions attached to them. Data the store retains itself and files it downloads are subject to the store’s own deletion procedures.
- The editor uses search results for selection. DealDuo does not maintain a separate permanent customer directory for this purpose. When you save a discount, Shopify retains the relevant eligibility settings.
- You can replace or delete a saved plan-change draft. The app also requests its removal after successful use. Subscription records and technical credentials are needed to operate and administer the selected plan.
- We remove drafts from the active system 28 days after you last save them. Temporary plan change checks expire after one day. To let you resume a confirmed pause, we store the discount ID, original schedule and technical verification details until reactivation or the original end date, for up to 90 days.
- To protect customer data, we record the time, type and outcome of each relevant operation along with pseudonymous store and staff identifiers. These logs exclude customer names and search terms. We remove entries after 29 days or sooner if they are no longer needed.
- We encrypt details used to identify a privacy request and remove them when we close the case. An hourly cleanup removes details from open cases after 28 days, or 26 days for a follow-up store deletion notice. Earlier deletion requirements take priority.
- When you uninstall DealDuo, we initiate removal of the data we hold for your store. Unless applicable law prohibits deletion or provides for a different deadline, remaining merchant data, including copies, must be deleted within 30 days of the earliest applicable trigger. These triggers include uninstallation, the data no longer being needed for the service and an enforceable deletion request.
- We keep records required by law separately and use them only for the required purpose.

We remove support content once a case is closed and the information is no longer needed for follow-up. We keep completed plan records only through settlement and resolution of objections. We delete diagnostic data once the issue is resolved and security checks are complete. Earlier deletion obligations for store data still apply.

For our own tax records, [section 147 of the German Fiscal Code](https://www.gesetze-im-internet.de/ao_1977/__147.html) generally requires six years for business correspondence, eight for accounting vouchers and ten for books and annual accounts, starting at the end of the relevant calendar year. Statutory extensions may apply.

We keep no additional backups of our own. Cloudflare provides recovery windows of up to 30 days for [D1](https://developers.cloudflare.com/d1/reference/time-travel/) depending on the plan and for [SQLite storage](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/). Following a restore we reapply previous deletions before further use.

## What are my rights?

Depending on the circumstances, you may request access, correction, erasure, restriction of processing and data portability. If processing is based on your consent, you can withdraw that consent at any time. This does not affect the lawfulness of processing before you withdrew it.

**Right to object.** Where we rely on legitimate interests, you may object at any time on grounds relating to your particular situation. We will stop the processing unless we can demonstrate compelling legitimate grounds that override your interests and rights or we need the data for legal claims.

Email us at the address above. If possible, include the store involved and the reason for your request. We will ask for further details only if necessary to identify the relevant records securely. You may lodge a complaint with a supervisory authority, including one where you normally live, work or believe an infringement occurred. In Berlin, you can contact the [Berlin Commissioner for Data Protection and Freedom of Information](https://www.datenschutz-berlin.de/buergerinnen-und-buerger/beschwerde/einreichen-einer-beschwerde).
