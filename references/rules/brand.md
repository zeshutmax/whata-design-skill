# Quality Bar: brand
Severity: blocker (never traded for style), major, minor, advisory. Labels: standard, evidence, craft-consensus, our-take.

### `brand-server-rendered-content` [blocker · evidence]
The initial HTML response (before any JavaScript runs) contains the brand name, the h1, the hero description, primary navigation links, the main body copy and the JSON-LD.
- Why: Vercel/MERJ: none of the major AI crawlers (GPTBot, ClaudeBot, PerplexityBot) render JavaScript; ChatGPT and Claude fetch JS files (11.50% and 23.84% of fetches) without executing them. Only Gemini, via Googlebot, renders. Client-only content is invisible to most answer engines. Caveats: Vercel's data is from late 2024; crawler capabilities can change, but no engine has documented JS rendering since.
- Check (automated): curl the page with a GPTBot user agent and no JS; assert the raw HTML contains the site name, the h1 text, hero paragraph, nav hrefs and the application/ld+json blocks found in the rendered DOM. (tools: curl, playwright (rendered DOM for comparison))
- While designing: Render all content and metadata on the server (SSG/SSR); use client JavaScript only for enhancement.
- Sources: vercel-ai-crawler-2024, google-ai-features, ahrefs-ai-overlap-2025

### `brand-ai-crawlers-deliberate` [major · standard]
robots.txt makes an explicit, documented choice per AI agent, and when AI-search visibility is wanted it does not block retrieval and search agents (Googlebot, OAI-SearchBot, Claude-SearchBot, Claude-User, PerplexityBot), whatever it decides for training agents (GPTBot, ClaudeBot, Google-Extended).
- Why: OpenAI: 'Each setting is independent'; allowing OAI-SearchBot while disallowing GPTBot keeps search visibility without training use. Anthropic: blocking Claude-SearchBot or Claude-User 'may reduce visibility'. Perplexity: allow PerplexityBot to appear. Google-Extended 'does not impact a site's inclusion in Google Search'. Caveats: User-triggered fetchers (ChatGPT-User, Perplexity-User) may ignore robots.txt; Whether blocking training crawlers reduces future model knowledge of the brand is unmeasured; Value of being cited is contested: Pew found links inside Google AI summaries were clicked on 1% of visits, while Seer found cited brands earned 35% higher organic CTR (0.70% vs 0.52%) than uncited ones, without proving causation.
- Check (automated): Parse robots.txt; for each search/retrieval agent assert '/' is allowed (no matching Disallow, including via User-agent: *); report training-agent rules; assert the direction or README records the chosen policy. (tools: robots-parser, curl)
- While designing: Write robots.txt to allow the search and retrieval bots explicitly and decide training bots separately, with a comment naming the choice.
- Sources: openai-bots, anthropic-crawlers, perplexity-bots, google-common-crawlers, pew-ai-summary-2025, seer-aio-ctr-2025

### `brand-asset-set-declared` [major · craft-consensus]
The direction file names one to three distinctive brand assets beyond the name (for example a mark, a colour used in a fixed role, a character, a shape or a type treatment), and each named asset appears in the hero and in at least two other sections of the homepage.
- Why: Ehrenberg-Bass: distinctive assets must be famous and unique, and fame only comes from repeated exposure. Ipsos (12,000+ assets) finds 15% reach gold, and brands with the most strong assets are 31% more likely to be considered and 38% more likely to be used; it attributes strength to 'persistent and recognisable use'. Caveats: Evidence comes from packaging and advertising, not websites; no study measures asset repetition on a homepage; Overuse can tip into visual noise; distinct-section-rhythm-varied still applies.
- Check (hybrid): Read the direction file for an 'assets' list of 1-3 items. For each, a reviewer (or selector map in the direction file) confirms presence in the hero and in two or more other sections of the rendered page. (tools: manual review, playwright)
- While designing: Pick one to three brand assets, write them into the direction file, and repeat each one, unchanged, in the hero and at least two later sections.
- Sources: eb-brands-of-distinction, romaniuk-2018-dba, ipsos-2026-recognisably-you, sharp-2010-hbg

### `brand-assets-consistent-everywhere` [major · craft-consensus]
Brand colours, logo and display font come from a single token source, and the logo file, favicon, Organization logo and OG image all use the same mark; no page renders an off-token variant of a brand colour or a second logo version.
- Why: Ehrenberg-Bass: 'Inconsistencies in colours, fonts, logos and the like are the enemy of distinctive asset building.' Blake et al. (2015): 1 of 85 people could draw the Apple logo, and fewer than half picked it from close variants, so recognition depends on seeing the identical form every time. Caveats: The popular 'consistency raises revenue 23%' (Lucidpress) is a respondent estimate and must not be cited as the reason; Dark mode needs a tuned variant; declare it as a token pair rather than an ad-hoc colour; Binet & Field (IPA Databank, 996 campaigns) argue brand effects build over periods longer than 6 months, which supports keeping the identity fixed across campaigns; their data are awards entries.
- Check (automated): Collect computed colours of elements tagged as brand (logo, primary buttons, accents) across all pages and assert each matches a --brand-* token exactly; hash or visually compare header logo, favicon source, Organization.logo and og:image mark region. (tools: playwright, css token census, image diff)
- While designing: Define brand colours, logo and display font once as tokens and reference only those tokens; reuse the same mark file for logo, favicon, Organization logo and share image.
- Sources: eb-brands-of-distinction, blake-2015-apple, ipsos-2026-recognisably-you, demandmetric-lucidpress-2016, binet-field-2013

### `brand-name-consistent-everywhere` [major · standard]
The same site name string appears in the home page's WebSite structured data name, og:site_name, the brand part of every <title>, the header logo's accessible name and the footer, with any abbreviations listed in alternateName.
- Why: Google generates site names from WebSite structured data (the 'strongest signal'), og:site_name, title, headings and 'references to it that appear on the web', and asks for the same name across all home page sources and duplicate home pages.
- Check (automated): Parse JSON-LD WebSite.name, og:site_name, the brand segment of <title> (text after the last delimiter), header logo accessible name and footer text; assert all equal (case-insensitive) or listed in alternateName. (tools: playwright, cheerio, Rich Results Test)
- While designing: Choose one site name string and use it verbatim in WebSite JSON-LD, og:site_name, every title's brand suffix, the logo's accessible name and the footer.
- Sources: google-site-names, google-title-links

### `brand-organization-structured-data` [major · standard]
The home page or about page carries Organization (or the most specific subtype) JSON-LD with name, url, a logo of at least 112x112 px that is crawlable and legible on white, and sameAs links to every official profile.
- Why: Google uses Organization.logo to choose the logo shown in results and knowledge panels, and url, sameAs and identifiers to tell the organisation apart from others; logo minimum 112x112 px, crawlable, should look right on a white background. Caveats: No property is required and display is never guaranteed.
- Check (automated): Parse JSON-LD; assert Organization-type node with name, url, logo; fetch logo URL (200, not blocked by robots.txt), check natural size >= 112x112; assert sameAs is a non-empty array of absolute URLs. (tools: curl, Rich Results Test, image-size)
- While designing: Add Organization JSON-LD with name, url, a 112 px-plus logo that reads on white, and sameAs links to the brand's official profiles.
- Sources: google-organization-sd, google-knowledge-panel

### `brand-website-structured-data` [major · standard]
The home page at the domain or subdomain root carries one WebSite JSON-LD node with name, url (the canonical home URL) and alternateName, and the same markup is served on every duplicate home URL (http/https, www/non-www).
- Why: Google: WebSite structured data is the strongest site-name signal; name and url are required, alternateName recommended with the lowercase domain as last fallback; it must be on the home page, and subdirectories cannot have their own site name. Caveats: Google says site names are automated and not guaranteed; markup states a preference.
- Check (automated): Fetch the root URL and its variants; assert exactly one WebSite node with name, url equal to the canonical root, and alternateName present. (tools: curl, Rich Results Test, schema validator)
- While designing: Add a single WebSite JSON-LD block to the root page with name, url and alternateName (ending with the lowercase domain).
- Sources: google-site-names

### `brand-who-is-responsible` [major · standard]
The homepage links, in the header or footer, to an About page that names the people or company responsible for the site and to a contact route (email, form or address), and both pages load without sign-in.
- Why: Search Quality Rater Guidelines (Sep 2025): 'Trust is the most important member of the E-E-A-T family'; raters start at the About us page, and 'A complete lack of information about who is responsible for the website' on pages requiring trust earns the Lowest rating. Google's helpful-content guide asks whether readers can find an author page or About page. Caveats: Rater guidelines describe how raters judge quality, not a direct ranking input; E-E-A-T 'isn't a specific ranking factor'.
- Check (automated): From the home page, find links whose text or href matches about/team/company and contact; fetch both (200, no auth wall); assert the About page contains a person or legal-entity name. (tools: playwright, crawler)
- While designing: Link an About page that names the people or company behind the site and a working contact route from every page's header or footer.
- Sources: google-qrg-2025, google-helpful-content

### `brand-asset-not-colour-alone` [minor · evidence]
The brand's primary distinctive asset is not a colour alone: the brand colour is always paired with a mark, shape, character or type treatment that can identify the brand in greyscale.
- Why: In Ipsos/JKR's test of five asset types (over 26,000 respondents) only 4% of colour assets reached gold, against 31% for product, 19% for logos and 16% for mascots. Ehrenberg-Bass rates uniqueness above fame, and a single hue is rarely unique within a category. Caveats: Ipsos does not publish its gold thresholds; numbers are a commercial study; A few brands own a colour outright (e.g. by long use); for them colour can lead; Do not justify this rule (or its opposite) with the untraceable "colour raises brand recognition 80%" stat; its usual source (Hoadley 1990) studied colour in tables and graphs. Colour vs greyscale scene memory gains are 5-10% (Wichmann 2002).
- Check (manual): Render the hero and header in greyscale (CSS filter: grayscale(1)); a reviewer confirms the brand is still identifiable from mark, shape or type. (tools: playwright, manual review)
- While designing: Give the brand colour a partner: a mark, shape or type treatment that still identifies the brand when the page is greyscale.
- Sources: ipsos-jkr-2023, eb-brands-of-distinction, hoadley-1990-colour, wichmann-2002-colour

### `brand-citable-facts` [minor · evidence]
The homepage or the page it links as 'About' states, in plain self-contained sentences, what the brand is, who it is for, and at least one specific number or named fact with its source, so that a single sentence can be quoted without surrounding context.
- Why: GEO (Aggarwal et al., KDD 2024): adding statistics raised visibility +30.6% and quotations +40.9% (PAWC) on GEO-bench, and statistics +37.2% subjective impression on Perplexity.ai; fluency +28.0%. Google asks whether content offers 'original information, reporting, research, or analysis'. Caveats: GEO used a simulated GPT-3.5 engine and measured share of words, not citations or clicks; gains on Perplexity were smaller (+20.7% for quotations) and Cite Sources hurt the rank-1 source (-30.3%); Overlaps copy-proof-verifiable, which requires each number to be sourced; this rule requires at least one citable fact to exist; Ranking still gates citation for Google: 76.1% of AI Overview citations rank top 10, but only about 8% of ChatGPT citations do (Ahrefs 2025), so on-page edits matter more where ranking matters less.
- Check (hybrid): Automated: find a sentence of <= 30 words containing the site name and a category noun; find at least one sentence with a digit and a link or named source. Manual: reviewer confirms each such sentence makes sense out of context. (tools: cheerio, manual review)
- While designing: Write one self-contained sentence saying what the brand is and for whom, and back the main claim with one specific, sourced number.
- Sources: aggarwal-2024-geo, google-helpful-content, ahrefs-aio-top10-2025, ahrefs-ai-overlap-2025

### `brand-entity-description-consistent` [minor · our-take]
One canonical brand description (a single sentence of 25 words or fewer naming what the brand is and its category) is used, word for word or nearly so, in the meta description of the home page, Organization.description, og:description and every external profile listed in sameAs.
- Why: Google disambiguates organisations through url, sameAs and identifiers and builds site names partly from references across the web; raters judge reputation from Wikipedia and independent sources. Profound: Wikipedia is ChatGPT's top-cited domain (7.8% of all citations). Ahrefs: branded web mentions correlate 0.664 with AI Overview brand visibility, against 0.218 for backlinks. Caveats: No engine documents a rule requiring identical descriptions across Wikipedia, Wikidata, LinkedIn and Crunchbase; the mechanism is inferred; Ahrefs data is correlational and vendor-published.
- Check (hybrid): Automated: compare home meta description, Organization.description and og:description for near-identity (similarity >= 0.8). Manual: open each sameAs profile and confirm the same name and category description. (tools: cheerio, string similarity, manual review)
- While designing: Write one sentence that names the brand and its category, and reuse it in the meta description, Organization.description, og:description and every official profile.
- Sources: google-organization-sd, google-site-names, google-qrg-2025, profound-citations-2025, ahrefs-aio-brand-2025

### `brand-favicon-search-ready` [minor · standard]
The home page declares a square favicon of at least 48x48 px with <link rel="icon">, at a stable URL that is not blocked by robots.txt, showing the same mark as the logo.
- Why: Google shows the favicon beside results: it must be square, at least 8x8 px (larger than 48x48 recommended), crawlable by Googlebot-Image, at a stable URL, and 'visually representative of your website's brand'. At that size it is the smallest repeated exposure of the brand mark. Caveats: Google does not guarantee favicon display even when all rules are met.
- Check (automated): Parse <link rel~=icon>; fetch the href; assert 200, square, width >= 48; check robots.txt does not disallow it; compare against the logo mark visually. (tools: curl, image-size, robots-parser)
- While designing: Ship a square favicon of 48 px or more, drawn from the logo mark, linked from the home page and never renamed.
- Sources: google-favicon, eb-brands-of-distinction

### `brand-no-keyword-stuffing` [minor · evidence]
No non-brand keyword phrase is repeated more than twice in any heading, title or meta description, and body copy reads naturally aloud with no strings of keyword variants.
- Why: GEO: keyword stuffing lowered visibility by 8.3% on GEO-bench and 9.1% on Perplexity.ai (PAWC), the only tested method that hurt. Google title guidance: 'no reason to have the same words or phrases appear multiple times'. Caveats: The subjective-impression score rose slightly with stuffing (+4.7% GEO-bench, +13.8% Perplexity), so the evidence is about share of words, not judged quality.
- Check (automated): Tokenise titles, headings and meta descriptions per page; flag any non-stopword n-gram (n=1-3, excluding the site name) appearing more than twice per element group; manual read of flagged body copy. (tools: cheerio, n-gram counter)
- While designing: Say each idea once in plain words; never repeat a keyword phrase to rank.
- Sources: aggarwal-2024-geo, google-title-links, google-snippets

### `brand-prototypical-skeleton` [minor · evidence]
Page structure follows the category's conventions (logo top-left, primary navigation in the header, a hero that states what the site is, footer with contact and legal links); distinctiveness is carried by assets, type, colour and imagery, not by moving standard parts to unexpected places.
- Why: Tuch et al. (2012): low visual complexity and high prototypicality produce the most appealing first impressions, with effects visible at 17-50 ms. Lindgaard (2006): appeal is judged within 50 ms. Reber (2004): prototypicality increases processing fluency and liking. Google says sitelinks come from informative, compact headings and a logical internal link structure, which a conventional navigation supplies. Caveats: Conflicts with uniqueness: Ehrenberg-Bass and the isolation effect reward difference. Resolution here (typical skeleton, distinctive surface) is our interpretation; Award-oriented portfolio sites deliberately break structure; this rule targets brand and product homepages.
- Check (hybrid): Automated: header contains logo and nav, footer contains contact/legal links, h1 within first viewport. Manual: reviewer confirms unusual treatments are visual (assets) not structural. (tools: playwright, manual review)
- While designing: Keep the skeleton conventional for the category and spend all the distinctiveness on the brand's assets, type, colour and imagery.
- Sources: tuch-2012, lindgaard-2006, reber-2004-fluency, reinecke-2013, google-sitelinks

### `brand-share-preview-complete` [minor · standard]
Every page sets og:title, og:type, og:url (canonical), og:image with og:image:width, og:image:height and og:image:alt, og:site_name, og:description and twitter:card=summary_large_image, and the share image shows the brand mark or a brand asset.
- Why: Open Graph requires og:title, og:type, og:image and og:url, with optional og:site_name and image width/height/alt. A link shared in chat or social is often the first exposure of a brand, so the preview should carry a distinctive asset (Ehrenberg-Bass: assets build only through exposure). Caveats: X card image-size limits were not verified in this research (docs unreachable).
- Check (automated): Parse meta tags on every page; assert presence and non-empty values; fetch og:image (200, dimensions match declared width/height); reviewer confirms the image includes the mark. (tools: cheerio, curl, opengraph debugger)
- While designing: Emit the full Open Graph set plus twitter:card=summary_large_image on every page, with a share image built from the brand mark.
- Sources: ogp, x-cards, eb-brands-of-distinction

### `brand-title-brand-delimiter` [minor · standard]
The home page <title> describes what the site offers (never just 'Home' or only the brand), and every page's <title> carries the site name once, at the start or end, separated by a hyphen, colon or pipe, with no word repeated.
- Why: Google: avoid 'Home' on the home page; 'Brand your titles concisely' with the site name at the beginning or end separated by a delimiter; there is 'no reason to have the same words or phrases appear multiple times'. Complements copy-page-title-length, which covers length and uniqueness. Caveats: Google may rewrite titles from anchors or on-page text regardless.
- Check (automated): For each page, assert title is not 'Home'/'Homepage', contains the site name exactly once as the first or last segment split on [-|:–], and no non-stopword token repeats. (tools: cheerio, crawler)
- While designing: Write titles as 'What this page offers | Brand', and on the home page say what the site is before the brand.
- Sources: google-title-links, google-site-names

### `brand-earned-proof-linked` [advisory · our-take]
Where independent coverage, reviews or awards exist, the homepage links to at least one of them at its original third-party URL rather than only quoting it, and the brand's sameAs list includes the profiles where independent reviews live.
- Why: Raters are told to 'Be skeptical of claims that websites make about themselves' and to look for independent reviews, news and Wikipedia. Chen et al. (2025) find AI search shows 'a systematic and overwhelming bias towards Earned media' over brand-owned content, and Ahrefs finds web mentions correlate 0.664 with AI Overview visibility. Caveats: Linking out does not create earned media; it only makes existing coverage verifiable. The main lever is off-site; Chen et al. is a preprint; Ahrefs is correlational; Overlaps copy-proof-verifiable, which requires sources for claims.
- Check (hybrid): Automated: count outbound links from the homepage to domains other than the site's own and its social profiles inside press, review or testimonial sections. Manual: confirm they point to genuine independent sources. (tools: cheerio, manual review)
- While designing: When the brand has real press or reviews, link to the original third-party pages, not just a logo strip or a pulled quote.
- Sources: google-qrg-2025, chen-2025-geo-earned, ahrefs-aio-brand-2025

### `brand-high-arousal-share-hook` [advisory · evidence]
The element the brand expects people to share (signature visual, data point or tool) is designed to evoke a high-arousal response (awe, surprise or strong practical value) and is reachable at its own URL with its own share preview.
- Why: Berger & Milkman (6,956 NYT articles): per +1 SD, awe raised the probability of making the most-emailed list 30%, practical value 30%, interest 25%, surprise 14%, while sadness lowered it 16%; lab studies show arousal drives sharing. Caveats: The data are news articles shared by email in 2008, not brand homepages; Anger and anxiety also raise sharing (+34%, +21%) but are inappropriate brand levers.
- Check (manual): Reviewer names the intended share element, confirms it has a dedicated URL with Open Graph tags, and judges whether it offers awe, surprise or concrete practical value. (tools: manual review, opengraph debugger)
- While designing: Make the one thing worth sharing either awe-inspiring or very useful, and give it its own URL and preview card.
- Sources: berger-milkman-2012, ogp

### `brand-llms-txt-optional` [advisory · evidence]
An llms.txt file, if present, is not counted as AI-visibility work: no checklist or report credits it for citations, and it never replaces server-rendered content, structured data or crawler access.
- Why: Google: 'You don't need to create new machine readable files, AI text files... to appear in Google Search'; Search doesn't use them. Ahrefs (137,210 domains, May 2026): 97% of llms.txt files received zero requests, and AI retrieval bots made only 1.1% of requests. The proposal itself names no engine that reads it. Caveats: Coding agents (GPTBot, Claude-Code most frequent) do fetch it, so it can help documentation sites serve agents; Adoption estimates range from under 0.005% to 28% depending on sample.
- Check (manual): Reviewer confirms the visibility checklist does not list llms.txt as a lever and that the other ai-visibility rules pass independently. (tools: manual review)
- While designing: Treat llms.txt as optional documentation for agents, and put visibility effort into rendered HTML, structured data and crawler access.
- Sources: google-ai-features, ahrefs-llmstxt-2026, llmstxt-spec

### `brand-one-signature-moment` [advisory · our-take]
The homepage has exactly one designated signature element (an object, interaction or image built from a brand asset), named in the direction file, that differs visibly from everything around it; no other element in the same viewport competes with it in scale or motion.
- Why: The isolation (von Restorff) effect: an item distinct from its context is remembered better (Hunt 1995). Berger & Milkman found awe raises the chance of sharing by 30% per SD. Several unusual elements at once remove the isolation that makes one memorable. Caveats: Isolation-effect research uses word lists and simple stimuli, not web pages; Prototypicality research (Tuch 2012) warns that unusual pages are liked less at first glance; keep the signature inside a typical structure.
- Check (manual): Reviewer confirms the direction file names one signature element, finds it on the page, and checks no other element in its viewport has comparable size, motion or contrast. (tools: manual review)
- While designing: Design one signature element from a brand asset, give it room and stillness around it, and keep everything else in its viewport quieter.
- Sources: hunt-1995-restorff, berger-milkman-2012, eb-brands-of-distinction

### `brand-original-citable-asset` [advisory · craft-consensus]
The homepage links to at least one original, linkable asset the brand owns (its own data, research, benchmark, free tool or reference) with a date and method note, rather than only product pages.
- Why: Backlinko/BuzzSumo (912M posts): 94% of posts earn zero external links, so ordinary pages are rarely cited. Google asks whether content provides 'original information, reporting, research, or analysis'. GEO found statistics added +30.6% visibility. Berger & Milkman: practical value raised sharing 30% per SD. Caveats: No study found that measures the link share of original research specifically; the claim that it 'earns the most links' is untraced; Backlinko's study is from 2019 and is practitioner data.
- Check (manual): Reviewer identifies the linked asset, confirms it contains original data or a tool not available elsewhere, and that it shows a date and method. (tools: manual review)
- While designing: Give the brand one original, dated, citable asset (data, benchmark or tool) and link it from the homepage.
- Sources: backlinko-content-study, google-helpful-content, aggarwal-2024-geo, berger-milkman-2012
