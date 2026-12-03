# Quality Bar: conversion
Severity: blocker (never traded for style), major, minor, advisory. Labels: standard, evidence, craft-consensus, our-take.

### `conv-no-fake-urgency` [blocker · standard]
The page has no countdown timer, 'only N left', 'N people viewing' or 'offer ends soon' message unless it reflects a real deadline or stock level from data, and no timer resets on reload or for a new visitor.
- Why: Falsely claiming limited-time availability to force a decision is banned outright in the EU (UCPD Annex I point 7) and UK (DMCC Act 2024 Sch. 20 para 7). The EU's 2023 sweep found fake countdown timers on 42 of 399 shops checked. Luguri & Strahilevitz (1,963 US adults) show such pressure tactics do raise acceptance (11.3% control vs 25.8% mild vs 41.9% aggressive dark patterns), which is why regulators target them. Caveats: Real launch dates, real cohort caps and real sale end dates are lawful and can be shown; DSA Art. 25 applies to online platforms; ordinary company sites are covered by the UCPD and national law.
- Check (hybrid): Search the DOM and scripts for countdown/timer/stock/viewers widgets; reload in a fresh profile and confirm any timer shows the same end time; ask the owner for the data source behind each scarcity claim. (tools: playwright, manual-review)
- While designing: If the brief gives a real deadline, show the fixed date in text ('Founders' price until 31 January'); otherwise build no timer or scarcity badge.
- Sources: eu-ucpd-annex-i, uk-dmcc-2024-sch20, ec-dark-patterns-sweep-2023, luguri-strahilevitz-2021, eu-dsa-art-25

### `conv-first-screen-says-what-and-next` [major · evidence]
At 375x667 and 1440x900, the first viewport shows the H1 naming what the product or service is, a one-sentence explanation of who it is for or what it does, and the primary call to action, all without scrolling.
- Why: NN/g 2018 eyetracking (120 people, 130,000+ fixations) found 57% of viewing time above the fold and 74% in the first two screens; dwell-time analysis of 205,873 pages (Liu, White & Dumais 2010) shows exit risk is highest in the first 10 s. Nielsen's homepage guideline 1 asks for a tagline that says what the company does. Caveats: Practitioner tests show long-copy pages with a lower CTA beating short ones for complex or expensive offers (MarketingExperiments +74% donor conversion, but copy was added at the same time); keep a CTA in the hero and repeat it after the argument rather than removing the long argument; NN/g's pages were news, e-commerce, blogs and FAQs, not landing pages; Overlaps copy-headline-swap-test (which judges headline specificity); this rule judges placement.
- Check (automated): Screenshot both viewports with Playwright; assert the H1, the subhead paragraph and the primary CTA element have bounding boxes fully inside the initial viewport; a human confirms the H1 + subhead state the offering literally. (tools: playwright, getBoundingClientRect)
- While designing: Size the hero so H1, one-line subhead and the primary button fit inside 667 px tall on mobile, and put any big visual below or beside them, never above.
- Sources: nngroup-scrolling-2018, liu-white-dumais-2010, nngroup-homepage-top10-2002

### `conv-form-minimum-fields` [major · evidence]
A waitlist, newsletter or free sign-up form asks for email only (name optional at most), and a demo or contact form asks only for fields the next step needs, with no phone, street address, age or free-text field unless the brief states why it is required.
- Why: HubSpot's analysis of 40,000+ landing pages found conversion falls as fields increase, most sharply for phone, age, street address, multiple textareas and drop-downs (correlational). Baymard finds the average checkout has 11.3 fields where 8 would do, and 17% of shoppers have abandoned over a long or complicated checkout. Caveats: Fewer fields can lower lead quality; for sales-qualified demo forms the owner may trade volume for qualification, which should be a stated decision; The Expedia '$12M from one field' story is untraceable and should not be cited; a11y-coga-visible-help-contact already caps contact forms at 3 required fields.
- Check (automated): List every input, select and textarea in conversion forms with its required state and autocomplete/type; flag tel, street-address, bday and textarea fields and any sign-up form with more than 2 fields; a human checks the brief for the stated reason. (tools: playwright, dom-inspection)
- While designing: Build the waitlist form as one email input plus one button, ask for anything else after sign-up, and add each extra demo-form field only if the brief names who uses it.
- Sources: hubspot-zarrella-form-fields, baymard-checkout-fields, baymard-cart-abandonment, expedia-company-field

### `conv-neutral-decline-no-preselection` [major · standard]
Opt-in checkboxes for marketing, add-ons or paid extras are unchecked by default, and decline or dismiss options use neutral wording ('No thanks', 'Close') at a size and contrast a user can find, never guilt wording ('No, I don't want to grow my business').
- Why: Luguri & Strahilevitz's experiment shows mild dark patterns such as confirmshaming and hard-to-find declines more than doubled acceptance (11.3% to 25.8%) without backlash, so they look like wins in an A/B test while misleading users. The EU, UK and US treat deceptive interface design as an unfair practice (UCPD, DMCC, DSA Art. 25 for platforms). Caveats: A/B tests that measure only the immediate conversion will reward these patterns; measure downstream refunds, unsubscribes and complaints.
- Check (hybrid): Assert every checkbox in sign-up and checkout forms lacks the checked attribute on load; list text of dismiss/decline controls in modals and banners and flag first-person negatives; check decline control contrast at least 4.5:1. (tools: playwright, axe-core, manual-review)
- While designing: Leave every opt-in unchecked, write the decline as 'No thanks', and give it the same size as the accept option.
- Sources: luguri-strahilevitz-2021, eu-ucpd-annex-i, uk-dmcc-2024-sch20, eu-dsa-art-25, ec-dark-patterns-sweep-2023

### `conv-reviews-not-cherry-picked` [major · standard]
Displayed ratings show the average, the total count and the source, are not filtered to only 5-star reviews, and no review, testimonial or user count is invented, AI-generated, bought for sentiment or from an undisclosed insider.
- Why: Purchase likelihood peaks at 4.0-4.7 stars and falls toward a perfect 5.0 (Spiegel 2017). The FTC's 2024 rule bans fake and AI-generated reviews, undisclosed insider reviews and implying shown reviews are all or most reviews when negatives were suppressed, with civil penalties; the UK DMCC Act 2024 and EU UCPD Annex I 23b ban fake and unverified reviews. Caveats: Selecting a few representative testimonials is normal; the line is crossed when the selection misrepresents the overall rating or suppresses negatives.
- Check (manual): Compare displayed rating and count with the named source platform; check for a link to the source; ask the owner for the origin of each testimonial and any incentive or employment relationship. (tools: manual-review)
- While designing: Render ratings as 'score / 5 from N reviews on Source' with a link, and if the owner has no real reviews yet, leave the proof slot out rather than fill it with placeholders.
- Sources: spiegel-reviews-2017, ftc-reviews-rule-2024, uk-dmcc-2024-sch20, eu-ucpd-annex-i

### `conv-annual-price-shows-total` [minor · our-take]
When a pricing page offers an annual billing option shown as a per-month equivalent, the billed annual total appears next to it in the same type size or at most one step smaller, and the default toggle state is stated in plain words.
- Why: Temporal reframing ('$X per month') makes small amounts feel smaller but reverses for large ones (Gourville 1998, 2003: '$4200 per year' preferred to '$11.50 per day'), so the per-month figure alone misleads at the very amounts annual plans involve. Hiding the charged amount also engages drip-pricing and misleading-price rules (UCPD, DMCC). Caveats: No public controlled test of annual-toggle defaults or 'save 20%' badges was found; the rule rests on honesty and disclosure, not on a measured lift.
- Check (hybrid): Toggle each billing option; assert every per-month figure on an annual plan is accompanied by 'billed annually' and the total amount; measure font-size ratio of the total to the headline price. (tools: playwright, manual-review)
- While designing: Show '$12 /month, billed $144 yearly' under the annual price, and make the toggle say 'Billed monthly' / 'Billed yearly'.
- Sources: gourville-1998-pennies, eu-ucpd-annex-i, uk-dmcc-2024-sch20, nngroup-trustworthy-2016

### `conv-attributed-proof-near-decision` [minor · evidence]
At least one piece of specific, attributed proof (a testimonial with full name, role and company and a real photo, a third-party rating with its review count, or a named customer result) sits in the same section as, or directly before, the primary CTA or pricing.
- Why: Spiegel Research Center found purchase likelihood 270% higher with 5 reviews than none (+380% for higher-priced items, likely observational). NN/g's credibility study found third-party reviews and real people trusted more than anonymous claims, and lab work shows even a non-evidential photo makes a claim seem truer (Newman et al. 2012). Caveats: Spiegel's data are retail product reviews, not B2B homepages, and the method is not published; copy-proof-verifiable already requires proof to be checkable; this rule adds attribution format and placement; Truthiness effects mean photos persuade even when irrelevant, which is an ethical reason to use only real people.
- Check (hybrid): Locate the primary CTA and pricing sections; check that a testimonial/rating element exists within the same section or the one before; a human confirms each quote has full name, role, company and a real (not stock) photo, or a rating shows source and count. (tools: playwright, manual-review)
- While designing: Place the strongest attributed quote or the rating badge (source, score, count) immediately above the final CTA band and beside the pricing table.
- Sources: spiegel-reviews-2017, nngroup-trustworthy-2016, newman-2012-truthiness, cialdini-influence

### `conv-conversion-event-measured` [minor · our-take]
Clicking the primary CTA and successfully submitting each conversion form fire named analytics events (for example cta_click and signup_submit), so every later design change can be judged against the site's own baseline.
- Why: Most changes do not win: about 10-20% of experiments at Google and Bing and one third at Microsoft are positive, and winners usually move key metrics 0.1-1%. Published wins rarely transfer ('your mileage WILL vary') and are often underpowered (a +75% CTA claim had about 7.3% power). Benchmarks differ 2-6x by definition (Unbounce 6.6% median clicks-or-forms vs First Page Sage 1-3% MQLs), so only the site's own measured rate is a valid target. Caveats: Small sites rarely have the traffic for a properly powered A/B test (Kohavi: about 688K users per arm to detect +5% on a 0.91% base); for them, measurement guards against regressions rather than proving lifts; Analytics must respect consent rules; fire events through the consent-aware loader.
- Check (automated): In a test browser with the analytics debug view or a network listener, click the primary CTA and submit each form with test data; assert one event per action with a stable name and no duplicate fire. (tools: playwright, chrome-devtools-network, analytics-debugview)
- While designing: Add a data-event attribute to the primary CTA and dispatch a named analytics event only on a successful form response, not on button press.
- Sources: kohavi-thomke-hbr-2017, kohavi-2014-rules-of-thumb, kohavi-deng-vermeer-2022, kohavi-untrustworthy-ab-test, goodui-patterns, unbounce-benchmark-2024, firstpagesage-benchmarks

### `conv-cta-contrast-isolation` [minor · standard]
The primary CTA's fill colour has at least 3:1 contrast with the surface around it, its label at least 4.5:1 with the fill, and that fill colour is not used for any other large element in the same viewport.
- Why: WCAG 1.4.11 sets 3:1 for identifying UI components. The often-quoted 'red beat green by 21%' test (Performable, about 2,000 users, single homepage) is best explained by the button being the only red element: what helps is isolation and contrast, not a particular hue. Button colour/copy tests typically move CTR by only about 3-6%. Caveats: No controlled evidence that any specific colour converts better; brand palettes may use the accent elsewhere below the fold, which is fine; Button-copy 'wins' such as 'Start my free trial' (+90%, no sample published) are single untraceable tests; do not encode pronoun or colour choices as rules.
- Check (automated): Compute contrast of button background vs parent background and of label vs button background; sample the viewport's large elements (area over 2% of the viewport) and flag any other use of the CTA fill colour. (tools: axe-core, playwright, color-contrast-calculator)
- While designing: Reserve the accent fill for the primary button only, check it against both light and dark sections, and size it at least 44 px tall with generous padding.
- Sources: wcag22-1-4-11, kohavi-untrustworthy-ab-test, fitts-1954, aagaard-my-vs-your

### `conv-cta-repeat-after-proof` [minor · craft-consensus]
On pages longer than three viewports the primary call to action reappears after the main proof or pricing section and in a closing section, and any mobile sticky CTA appears only after the hero CTA has scrolled out of view.
- Why: Attention drops sharply after the third screen (NN/g 2018: 81% of viewing time in the first three screenfuls), so a visitor convinced lower down needs the action where they are. Sticky CTA tests are mixed (one test: add-to-cart +6.8% but conversion -7.7%; another: +20.4% on a homepage), and the pattern that avoids harm is to show the sticky bar only once the in-page button is gone. Caveats: Sticky CTA evidence is practitioner-grade and points both ways; a sticky bar must not cover content or cookie controls.
- Check (automated): Measure page height at 375 and 1440; if over 3 viewports, assert a primary-styled CTA exists below the proof/pricing section and in the last section; scroll on mobile and assert any fixed CTA is hidden while the hero CTA intersects the viewport. (tools: playwright, IntersectionObserver)
- While designing: Repeat the same primary button and label after testimonials or pricing and again in the footer CTA band; if you add a mobile sticky bar, toggle it with an IntersectionObserver on the hero button.
- Sources: nngroup-scrolling-2018, sticky-cta-tests

### `conv-hero-video-poster` [minor · standard]
Any hero background video is muted, has a still poster image that paints as the LCP candidate, does not start downloading before LCP, has a visible pause control if it runs more than 5 s, and is not played under prefers-reduced-motion.
- Why: No primary evidence shows autoplay hero video raises conversion; its documented costs are LCP weight (each 100 ms costs about 0.6% revenue at Bing) and WCAG 2.2.2, which requires a pause, stop or hide mechanism for motion over 5 s. Caveats: Video can explain a physical or visual product faster than copy, but no published controlled test was found either way.
- Check (automated): Inspect the hero video element for muted, playsinline, poster and preload=none/metadata; confirm in Lighthouse that LCP is the poster or text, not the video; emulate prefers-reduced-motion and confirm it does not play; check for a pause button with an accessible name. (tools: lighthouse, playwright, axe-core)
- While designing: Render the hero with a compressed poster image first and attach the video source after load, with a labelled pause button and a reduced-motion fallback to the still.
- Sources: wcag22-2-2-2, webdev-web-vitals, kohavi-2014-rules-of-thumb

### `conv-mark-required-and-optional` [minor · evidence]
In any form with more than three fields, required fields are marked (asterisk with a legend or the word 'required') and optional fields are labelled 'Optional'.
- Why: Baymard's checkout testing found that when only optional fields were marked, 32% of users hit a validation error for a missed required field; only 14% of desktop sites mark both. Caveats: Baymard's evidence is from checkouts and long account forms; NN/g has advised marking only the rare optional field when nearly all are required.
- Check (automated): For forms with more than 3 controls, assert each required control (required or aria-required) has a visible required marker in its label and each non-required one contains 'optional' in its label. (tools: playwright, axe-core)
- While designing: Add an 'Optional' suffix to optional labels and an asterisk plus a '* required' legend at the top of forms longer than three fields.
- Sources: baymard-required-optional

### `conv-no-false-floor` [minor · craft-consensus]
The first viewport at 375x667 and 1440x900 shows a visible cue that the page continues (part of the next section, a cut-off card or image, or text) rather than ending in a full-height hero with empty space at its bottom edge.
- Why: NN/g 2018 found users rarely go past the third screen and recommends avoiding false floors because people scroll only when given a reason; Chartbeat data shows most engaged time on content pages happens below the fold when the page invites scrolling. Caveats: Full-bleed 100vh heroes are common on award sites in the whata library; a scroll hint or peeking content satisfies the rule without changing the art direction.
- Check (hybrid): Screenshot both viewports; check that some element of the second section intersects the bottom 15% of the viewport, or a human confirms an explicit continuation cue. (tools: playwright, IntersectionObserver)
- While designing: Set the hero height to about 85-90% of the viewport (or min(100svh - 80px, content)) so the top of the next section peeks in.
- Sources: nngroup-scrolling-2018, chartbeat-slate-2013

### `conv-price-reachable` [minor · evidence]
For a self-serve product or a fixed-price service, the price or a 'from' price is reachable in one click from the homepage (a Pricing link in the header or a price near the CTA), and the pricing page shows what will actually be charged, including fees and the billing period.
- Why: NN/g's credibility research lists up-front disclosure of prices and fees as one of four trust factors, with users preferring price ranges to quote forms. Baymard's abandonment survey: 40% left over unexpected extra costs and 12% because they could not see the total up front. Caveats: Enterprise and bespoke B2B services often cannot publish a price; a 'from' price or a typical range satisfies the intent; a11y-coga-costs-up-front covers e-commerce and booking totals; this rule covers SaaS and service sites.
- Check (hybrid): Crawl header and hero links for a pricing destination or a currency amount; on the pricing page confirm every plan shows a number with currency and period, and any fee or tax note sits next to the price. (tools: playwright, manual-review)
- While designing: Put 'Pricing' in the header nav and, for a single-price product, state the price and billing period in the CTA's supporting line.
- Sources: nngroup-trustworthy-2016, baymard-cart-abandonment

### `conv-single-primary-action` [minor · craft-consensus]
Each landing page has one primary conversion action: every button styled as primary leads to the same destination or form, and other actions use a visibly secondary or link style.
- Why: Practitioner evidence for one goal per page is weak but consistent (VWO/Yuppiechef: removing nav raised sign-ups 3% to 6%, sample not reported), and Kohavi's work shows that modules added to a page mostly cannibalise clicks from other areas rather than adding new conversions. A single dominant action also makes the conversion measurable. Caveats: Homepages serve several audiences (buyers, job seekers, existing customers), so navigation stays; the rule limits primary styling, not links; Choice-overload meta-analysis finds no average effect (Scheibehenne 2010), so the case rests on clarity and measurement, not on 'fewer choices always convert'; Overlaps a11y-coga-limit-choices-per-screen on dominance; this rule adds the single-destination check.
- Check (automated): Collect all elements with the primary button class or the primary fill colour; assert their href/form targets resolve to one destination (allowing anchor links to the same form); list any second primary style. (tools: playwright, dom-inspection)
- While designing: Define one primary action for the page (for example 'Join the waitlist'), style only that as the filled button, and render every other action as a secondary outline or text link.
- Sources: vwo-yuppiechef-nav, kohavi-2014-rules-of-thumb, chernev-2015-meta, scheibehenne-2010-meta

### `conv-third-party-after-lcp` [minor · craft-consensus]
Chat widgets, popup tools, heatmaps, A/B-testing and marketing tags load after LCP (on idle or first interaction), and no anti-flicker snippet hides the page for more than its own timeout of about 1 s.
- Why: Third-party scripts compete with the hero for bandwidth and main thread, and every 100 ms costs measurable revenue in controlled tests (Bing -0.6%/100 ms). Independent evidence that chat widgets or popups lift conversion is weak (observational or vendor-only), so they should not be allowed to pay for themselves in speed. Caveats: Some A/B tools need early load to avoid flicker that itself biases tests; server-side testing avoids both problems; One observational study links live chat to +15.9% purchase probability for tablets; chat may earn its cost on high-consideration products if it loads lazily.
- Check (hybrid): In a Lighthouse or WebPageTest waterfall, confirm no third-party script request starts before the LCP timestamp and no third-party long task blocks the main thread before LCP; search the HTML for anti-flicker styles (e.g. opacity:0 on html/body) and their timeout. (tools: lighthouse, webpagetest, chrome-devtools-network)
- While designing: Load chat as a static launcher button that injects the vendor script on click, and defer all tags with async/defer or a consent-gated loader that waits for load or idle.
- Sources: kohavi-2014-rules-of-thumb, webdev-web-vitals, webdev-vodafone

### `conv-validate-on-blur` [minor · evidence]
Form fields are validated when the user leaves the field or submits, never while they are still typing a first attempt, and error and success messages stay visible next to the field until fixed.
- Why: In Etre's test for Luke Wroblewski (22 participants, 6 form variants) the best inline-validation version gave +22% success, -22% errors, +31% satisfaction and -42% completion time versus submit-only validation, while 'before and while typing' validation produced more errors and lower satisfaction; persistent messages beat fading ones. Caveats: Small within-subjects study (n=22); treat the percentages as indicative; For one-field email forms, validating on submit is enough.
- Check (hybrid): Type a partial email into each field and confirm no error appears until blur; blur with an invalid value and confirm an adjacent message linked by aria-describedby that stays until corrected. (tools: playwright, axe-core)
- While designing: Attach validation to the change/blur event, re-validate on input only after a field has already shown an error, and keep the message in the DOM next to the field.
- Sources: wroblewski-inline-validation-2009

### `conv-low-complexity-hero` [advisory · evidence]
The first viewport has one focal visual, at most one headline, one subhead and two buttons, and follows the category's conventional skeleton (logo top-left or centred, navigation in the header, call to action in the hero).
- Why: In lab studies low visual complexity plus high prototypicality gives the highest appeal ratings, with complexity effects already at 17 ms (Tuch et al. 2012, 119 sites) and complexity/colourfulness explaining about half the variance in appeal after 500 ms (Reinecke et al. 2013, 450 sites, 548 people); appeal feeds credibility judgements (Fogg 2003: design look in 46.1% of credibility comments). Caveats: These studies measure aesthetic appeal of screenshots, not conversion; the '50 ms to convert' reading is a misuse; Prototypicality pulls against whata's 'distinct' group: keep the skeleton conventional and spend distinctiveness on art direction, type and imagery; Preferences vary by education, age and country (Reinecke & Gajos 2014, about 40,000 participants).
- Check (hybrid): Count headings, paragraphs, buttons and images whose boxes fall inside the first viewport; flag more than 1 h1, more than 2 buttons or more than one dominant image; a human confirms the header layout matches category convention. (tools: playwright, dom-inspection)
- While designing: Keep the hero to one image or object, one H1, one subhead and at most a primary and a secondary button, and leave the logo-nav-CTA header in its expected places.
- Sources: tuch-2012-complexity-prototypicality, reinecke-gajos-2014, lindgaard-2006-50ms, fogg-2003-credibility

### `conv-no-decoy-plan` [advisory · evidence]
Every plan on a pricing page is one the business would be happy to sell and that a real segment would choose; no plan exists only to make another look better, and at most one plan carries a 'recommended' or 'most popular' badge that is true.
- Why: The decoy (attraction) effect taught from Ariely's Economist classroom example failed to appear with realistic stimuli in Frederick, Lee & Baskin 2014 (JMR), where decoys as often reduced the target's share; Yang & Lynn 2014 found it at chance levels. A compromise (middle) option does gain share in lab studies (Simonson 1989), so recommending a genuine middle plan is defensible. Caveats: Huber, Payne & Puto 2014 defend the attraction effect under specific conditions; Calling a plan 'most popular' when it is not may be a misleading claim under consumer law.
- Check (manual): For each plan ask the owner who buys it and how many did last quarter; confirm the 'most popular' badge matches sales data or reword to 'recommended for ...'. (tools: manual-review)
- While designing: Design plans around real segments with explicit differences, and label the suggested plan 'Recommended for teams of 5-20' rather than inventing popularity.
- Sources: frederick-2014-limits-attraction, simonson-1989-compromise, ariely-2008-predictably-irrational, chernev-2015-meta
