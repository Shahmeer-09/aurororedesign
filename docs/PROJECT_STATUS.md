# Project status

- **Last updated** · 2026-12-11
- **Current phase** · Public site pages ready for review

## Unified footer and inner-page polish

All routes now share the landing page’s compact four-column `#4E2F67` purple footer (`src/app/_components/site-chrome.tsx`, `src/app/home.css`), removing the old pink-cloud inner footer and chapter-overlap shift on inner pages. Fixed footer links so Explore, Sessions, and Connect work from every page (`/about`, `/starseeds`, `/products`, `/media`, `/partnerships`, `/services`, `/contact`, `/#retreat`, `/#meditation`, `/#sessions`), and moved `#top` to `<body>` in `src/app/layout.tsx` with a `Back to top ↑` link in the copyright row.

Inner-page polish (`src/app/inner.css`, `src/app/starseeds/page.tsx`, `src/app/partnerships/page.tsx`, `src/app/products/product-grid.tsx`): aligned `.edition` palette (`#faf6f0` paper, `#f3ece1` warm surface, `#4e2f67` purple accent, `#e8d3fa` hero lavender italic emphasis), switched buttons to pill shapes with `:active` press scale, softened image radii (arched portrait on About), refined `.edition h1` scale (`clamp(2.8rem, 5.4vw, 4.75rem)`, `line-height: 1.04`) so descenders clear, fixed Kejiwa `.partner-notes` alignment with `.wrap`, changed Starseeds hero artwork from `rounded-full` to `rounded-2xl` so lettering is not clipped, fixed tiny mobile About portrait / Starseeds artwork / Partnerships hero sizing, and preloaded the first three `/products` covers.

Checked: Biome (8 changed files, 0 errors/warnings), `tsc --noEmit`, `npm run build` (21/21 static routes), and headless Chrome at 1440×900 and 390×844 across `/about`, `/services`, `/starseeds`, `/media`, `/products`, `/products/seraphim-elohim`, `/partnerships`, and `/contact` (0px horizontal overflow, unified `#4E2F67` footer confirmed on all routes, 0 console errors). 320px width and live form submissions were not re-checked.

## Homepage scroll motion

Added Framer Motion (`motion/react` + `LazyMotion` with `domAnimation` and `MotionConfig reducedMotion="user"`, reusing already-installed `motion` ^14.14.0) scroll-trigger reveals in `src/app/_components/home-motion.tsx` across every homepage section (`src/app/page.tsx` and `src/app/_components/testimonial-showcase.tsx`): hero mount scale-fade, differential-speed opposing left/right glides on split layouts (About, Method rows, Fear Clear, Shop and Testimonials headers, Retreat), calm centered opacity fade-ins on centered blocks (Sessions heading/lede and Closing CTA), staggered scale-fade session and product cards, and featured testimonial scale-fade + staggered quote cards. All animations use compositor-friendly `opacity` and full `transform` strings (`translate3d`/`scale`) with a balanced `easeOutCubic` curve (`[0.33, 1, 0.68, 1]`), `16px` horizontal travel (staying inside container gutters so `overflow-x: clip` never slices headings), and medium-slow pacing (`0.92–1.3s`, `150ms` staggers); they fire once (`once: true`), reveal immediately on keyboard focus and reduced motion, and clip horizontal overflow per section (`overflow-x: clip`). Reserved `16.5rem` `min-height` on `.concept-meditation .meditation-signup` (with `900px` preload `rootMargin`) and added italic overhang padding on `.home-concept h2 em` to prevent Flodesk layout jumps and Chromium italic clipping mid-transition. Added `:active` press scale (`0.97`) on homepage actions and pointer-gated card hover lift via CSS `translate` in `src/app/home.css`.

Checked: Biome (0 errors/warnings), `tsc --noEmit`, `npm run build` (21/21 static routes), and headless Chrome at 1440×900 and 390×844 (all 46 `.motion-reveal` elements triggered to `opacity: 1`, 0 stuck, 0px horizontal overflow, 0 console errors). Reduced-motion live emulation and 320px width were not visually re-captured.

## Homepage phone lightening

One phone block (≤600px) at the end of `src/app/home.css` makes everything below the hero lighter: 1.7rem section headings, 0.9375rem body, 2.75rem section padding, smaller portrait arches (max 16rem), a compact method list, 16:9 session card images with a hairline border and soft shadow, product cards as compact rows (thumbnail, two-line description, price and small button), smaller testimonial quotes, and 2.75rem buttons. Desktop is unchanged. TypeScript passed. Biome passes for project files; it still reports formatting in the local `.commandcode/settings.json`, which this work did not touch. A headless Chrome capture at a 390×844 viewport confirmed every section. The menu, form submission, and 320px were not re-checked.

The same lighter type and spacing now apply up to 900px. From 440px to 900px, session cards are side-by-side rows with the image on the left. Tablets (601–900px) use a 44rem column, larger product thumbnails, and a three-part method row. Bold words in body copy use weight 600. Headless Chrome captures at 464px and 768px confirmed the layout.

On tablets (601–900px), the About and Fear Clear copy, the About buttons, the signup form, and the Readings heading are now centred under the centred portraits and section titles. Up to 900px, session card buttons match the product buttons: small (0.75rem) and on the right. Biome passed for `home.css`. Captures at 390px and 768px confirmed the layout.

Card buttons no longer wrap: they use `nowrap`, and between 901px and 1180px they're a step smaller (0.8125rem, tighter padding). In the 440–900px row cards, session buttons now sit at the left, under the description. Stacked phone cards (<440px) keep them on the right. Captures at 768px and 920px confirmed both.

Session cards are back to the large-screen card at every size (image on top, centred full-width button); the side-by-side rows are gone. Tablets: three compact columns from 760px (4:3 images, 0.75rem buttons), two columns with the third centred at 601–759px. Phones: 2:1 images, tighter body, 2.5rem buttons. Captures at 390px, 640px and 768px confirmed the layout.

Meet Aurora on phones: wider portrait (up to 22rem), a small "Meet Aurora" label above the heading (CSS only), centred heading, copy and buttons, and 0.875rem body text. Capture at 390px confirmed it.

Fear Clear on phones matches Meet Aurora: wider portrait, a "Free meditation" label (CSS only), centred heading and copy at 0.875rem, form fields left-aligned. Capture at 407px confirmed it.

Product cards on phones keep the tablet style: padded card with a rounded square thumbnail (6.25rem), cards 1.125rem apart, title 0.95rem, description 0.75rem. Session cards on phones: photo at 3:2 (was 2:1), title 1rem, description 0.8125rem, text centred. Biome passes; not yet re-captured.

Footer brand logo (homepage concept footer) now uses the header wordmark, aurora-logo-header5.png, at up to 15rem wide. Biome and tsc pass; not yet checked in a browser.

**Next:** check the phone and tablet pass on a real device and at 320px.

## Homepage polish

- Larger hero and menu logo, lighter purple menu curtain, icons on homepage and menu buttons (`_components/icon.tsx`), ghost-outline secondary links, borderless shadowed cards with the action button on the right, white marquee, method rows restored with larger numerals, section borders removed.
- Small-screen pass: Fear Clear heading fills the column on phones and sits closer to the form; method section drops its last divider and has less bottom space on phones; full-width session card buttons, product cards keep price and button on one row with a larger price (1.4rem desktop, 1.5rem phones), centred Readings and testimonial headings, closing CTA with link above a 90% solid button, footer copyright 2026.
- Checked: Biome, tsc, Chrome at 1440px and 390px for product cards. Closing CTA at 390px and the About and retreat buttons were not re-checked after the last edit.

## Homepage layout refinement

Session and product cards are 66rem wide with larger type. Trust Yourself Retreat and Fear Clear now use the arch portrait treatment from Meet Aurora (singing-bowl portrait for the retreat; meadow portrait with an offset outline arch for Fear Clear), the shop, Fear Clear, and retreat sections have tighter vertical padding (up to 5.5rem), and Meet Aurora uses the same outlined arch as Fear Clear. In Testimonials the plum featured card auto-rotates through all four stories (8s, crossfade, progress bars, pauses on hover, focus, expand, and off-screen; no autoplay under reduced motion) with an inline “Read full story” expander; Georgia P., Shanna S., and Aline G. stay below. The closing CTA uses the pink cloud photo with the buttons beside the headline. Biome and TypeScript passed; Chrome at 1440px confirmed each section. 390px and live signup submission were not re-checked.

## Homepage card and testimonial refinement

Session and product cards on Home now share one card: full-width image on top, title and description, and a ruled footer with the price and action pinned to the bottom, so rows align regardless of title length. Product art is shown uncropped in a square frame. The testimonials section moved below Trust Yourself Retreat and uses the About page data from `src/app/about/testimonials.ts` (shared with the About slider): a featured Erik L. quote plus Georgia P., Shanna S., and Aline G. excerpts. Biome and TypeScript passed. Chrome at 1440px confirmed the card alignment and testimonial layout; 390px was not re-checked.

## Homepage concept

The supplied HTML concept now guides every section below the original homepage hero and menu. The layout uses Adamina and Open Sans, the live Flodesk integration, verified session destinations, and the existing catalog and retreat details. Home uses a compact four-column footer from the HTML concept on #4E2F67. Chrome confirmed the footer layout and anchor targets at 1440px, 390px, and 320px, and the standard footer on About. Biome and TypeScript passed. Chrome at 1440px, 390px, and 320px confirmed the fonts, menu open and Escape, Flodesk rendering, link destinations, and horizontal fit. Live signup delivery remains untested.

The session and shop sections now use matching arched image cards above and below Fear Clear. Chrome confirmed all six images load, the sections fit at 1440px and 390px, and View more products points to the catalog.

## Typography refresh

Headings and quotations now use Adamina (regular 400) and body text, navigation, and controls use Open Sans (variable 300–800 with an italic face), both self-hosted from `src/app/fonts` and loaded through `next/font/local`. The old Geist and Cormorant Garamond files are removed. Display weights were normalized to 400 because Adamina ships a single weight, avoiding synthetic bolding. The production build and Biome passed. [DESIGN.md](DESIGN.md) reflects the new stack.

## Product detail pages

Each detail page has inline quantity controls, an Add to cart button, and three related products. The production build passed. Chrome verified the product ID and selected quantity in intercepted cart requests for all nine products at 1440px and 390px. Live cart and checkout were outside this check.

The retreat and Orion descriptions now spread the overview and program across the reading area. The catalog and detail routes are separate, and detail URL parameters resolve inside Suspense. Chrome checked all nine products and the catalog at 1440px and 390px without the reported URL data insight.

The nine product details use an ivory layout with original cover artwork, pricing, and a purchase link to Aurora’s shop. The reading section renders published copy from [the product export](product-details.json). Chrome checked all nine pages at 1440px and 390px for image loading, layout, prices, and purchase destinations. Checkout was outside this check.

## Footer navigation and product data

Every shared footer has a Back to top link. Chrome verified it on the main routes and a product detail page at 1440px, plus keyboard activation on Home and Products at 390px. The [product detail export](product-details.json) contains published copy, image URLs, prices, and purchase information for the nine catalog products. The copy matches the public detail pages. Prices and stock reflect the collection date.

## Photo CTA and footer spacing

About, Services, and Starseeds have taller photo CTAs. The Services invitation gives visitors examples of what they can ask Aurora about. Inner footers have more vertical space. Chrome confirmed the three photos stay fixed across scroll positions on desktop and scroll on touch screens and with reduced motion. Checked layout at 1440px and 390px.

## Contact, catalog, and closing sections

The catalog header blends into the ivory page with black controls. About, Services, and Starseeds use supplied CTA photographs with fixed desktop and scrolling touch backgrounds. Chrome verified these treatments and horizontal fit at 1440px and 390px.

## Contact refinement

Contact uses a layered display heading on warm white and aligns Aurora’s portrait with the bottom of the hosted form on desktop. Chrome confirmed the form renders at 1440px, 390px, and 320px. Submission remains untested.

## Shop and inner-page imagery

The catalog links to nine local product details with original artwork and descriptions adapted from Aurora’s WooCommerce listings. The publisher’s product pages handle purchases. About ends with a compact ivory invitation. Media pairs its page title and featured recording in the space hero. Inner heroes and footers use scroll-linked image movement and respect reduced motion. Inner footers include Aurora’s short introduction under the emblem.

## Inner page preview

Seven inner pages now use subject-specific openings and content-sized closing actions. About opens with Aurora’s portrait, Services with her work, Starseeds with a definition and night sky, Media with its playable recording, and Products with the full catalog, including both retreat payment options. Partnerships and Contact use the same overlay menu and editorial palette. The homepage retains its full booking footer.

The production build and targeted Biome check passed. Chrome reviewed the homepage and seven inner pages at 1440px and 390px. All visible main images loaded, each route had one H1, and internal fragment links resolved without horizontal overflow. The featured recording mounted its player on click and the external contact form rendered. Booking, inquiry submission, and checkout were not exercised. Full-page screenshots are in `/tmp/aurora-editorial-review`. Local development preview uses port 3000.

## Homepage demo

The local homepage pairs the supplied Aurora title artwork and original video with an ivory portrait introduction, session guide, full Erik L. testimonial over the Milky Way video, Fear Clear signup, and selected shop links. All eight pages now use the GSAP hamburger menu and the root-layout booking footer. The hero uses the original video and centered title. Home in the menu shows Aurora’s garden portrait. Desktop chapters have a 92svh minimum, and the shared plaster-textured footer links portraits to About, Services, and Media. Desktop and mobile Chrome verified navigation, Escape, focus return, reduced motion, and cross-page booking links.

The homepage hero booking CTA now sits at the lower right, separate from the title artwork and menu. Fear Clear continues to use Aurora’s singing-bowl portrait at `/aurora/services/aurora.webp`.

Chrome at 1440px and 390px confirmed the video and image load, pause/play, desktop parallax, reduced-motion pause, booking and meditation anchors, live signup fields, and horizontal fit. Payment, email delivery, and deployment are outside this demo check.

Homepage chapters now overlap on scroll. Chrome at 1440px and 390px confirmed the next chapter paints above the previous one, the sky video plays and pauses, and reduced motion disables the overlap.

The shared footer now fills a viewport with a larger mark, About copy, and four social icons. Fear Clear uses a textured plum backdrop with a cloud layer. Chrome at 1440px and 390px verified footer height, horizontal fit, signup rendering, and gentler scroll overlap after the hero.

The footer now uses a warmer purple texture and the same overlap travel as the hero transition. Later sections use lighter overlap. Background videos have no playback buttons and respect reduced motion. Chrome at 1440px and 390px confirmed in-view playback, reduced-motion pause, and the footer painting over the departing section.

The site uses its original Cormorant Garamond headings and Geist body text. A new twilight photograph adds shaped clouds to the lower hero. Middle sections use 16svh of overlap travel, while the hero and footer handoffs use 30svh. Chrome verified horizontal fit on all eight routes at 320px, 390px, and 1440px.

## Earlier site work

- Simplified the visual system across all eight pages. The original homepage video, moon phases, and Aurora’s photography anchor the design. Shared controls use flat gold and plum, interior titles use a solid backdrop, and the specialty list is static. The latest rules are in [DESIGN.md](DESIGN.md).
- Lint and the production build passed. Chrome checked all eight routes at 320px, 390px, and 1440px and verified the original video, reduced-motion fallback, mobile menu, carousel controls, product counts, and recording thumbnails. Live form submissions remain untested.

- The homepage now uses lunar phases over the original video, the summit meditation spread, a ruled session list, a six-product shelf, and a panoramic Starseeds illustration. The singing-bowl portrait matches the session list height on desktop. The signup button uses a flat pink hover treatment.
- Media leads with all eight recordings verified against the original Media page. Starseeds, About, Partnerships, and Services share the lunar banner and use page-specific layouts for their offerings, biography, gallery, and booking guide. Desktop and mobile Chrome checks covered all five pages, the eight thumbnails, and horizontal overflow. Live signup delivery remains pending.

- Strengthened the shared Motion reveals to a 600ms fade and 32px rise triggered 64px inside the viewport. Home now includes the complete meditation panel, service cards, product group, and About and Starseeds copy. Lint, TypeScript, and a production build passed. Chrome on port 3058 confirmed desktop and mobile entrances, no replay, reduced-motion changes, and visible content without JavaScript.

- The taller navbar stays pinned with a more transparent plum tint and visible backdrop blur. Primary buttons across the site, including the Flodesk signup, use hot pink and a purple hover glow. Secondary buttons use lavender outlines. Shared interior banners have a 400px minimum height.

- Reworked Services using the live session descriptions, service artwork, singing-bowl portrait, and two client testimonials. The session guide jumps directly to each service.
- Expanded the live partner descriptions and reworked the Kejiwa feature and TwistedSage gallery. Both partner destinations are retained.

- Added Services, Partnerships, and Contact routes with shared navigation and original artwork. Services and the homepage share booking destinations. Partnerships keeps both live store links. Contact embeds the original DigiStartup form and redirects from `/contact-aurora/`.

- Added local About and Starseeds routes and connected the header, footer, and homepage links. The legacy `/welcomestarseeds/` path redirects to `/starseeds`.
- About reuses Aurora’s original portrait, expands the biography and mission, and presents all four full testimonials with the original portrait selectors. Starseeds uses four original illustrations and directs Blueprint Activator inquiries to Contact.

- Redesigned `/products` with a compact title and all nine first-page products, local cover thumbnails, and links to the live shop for purchase.
- The Media page includes recorded appearances, the presenter feature, stage photograph, and speaking inquiry button.
- Added a redirect from `/mediakit/` to `/media` within the Next.js app and updated shared navigation links to reach the homepage sections from Media.

- Migrated page layouts and shared controls to Tailwind utilities. Edit the palette in `src/app/globals.css`. The Tailwind stylesheet compiled, and lint and TypeScript passed. The latest Media production build compiled the shared Tailwind styles.

- The action purple samples Aurora’s hair. The CSS theme controls the palette, including the hero tint and decorative glows. Lint and default and hover button contrast checks passed.

- The homepage plays Aurora Luna Star’s original hero MP4 from a local copy, with a matching poster for reduced motion. Lint and the production build passed. Chrome confirmed playback, the poster fallback, and the updated Media page on the production preview at port 3060.
- The Fear Clear panel uses the original Muse summit artwork. Session cards sit above a six-product preview. Meet Aurora has an arched portrait frame, and Starseeds uses the supplied illustration.

## Completed

- [x] Build the centered video hero, responsive navigation and footer, session list, About section, galaxy testimonial, and meditation signup.
- [x] Add reusable primary and outline styles through Button and ButtonLink.
- [x] Verify that the first two session links open the intended scheduler pages. Soul Evolutionary Alchemy links to Contact because its scheduler returns the general list.
- [x] Publish the Media page in the local production preview with the shared Tailwind theme and site navigation.

## Verification

Lint and a fresh production build passed. Chrome on port 3056 confirmed the new video autoplays and loops, the matching poster appears with reduced motion, and the navbar remains pinned at mobile width. Chrome also confirmed the 47% tint, blur, and reduced-transparency fallback.

Lint and the production build passed. Chrome on port 3055 confirmed the shared CTA, hover glow, outlined cart, translucent header, and desktop and mobile pinning on Media. The Flodesk styling was checked against matching markup. Live form submission and hosted Contact form styles were outside this check. The existing dev server on port 3000 served stale CSS during verification.

Lint and TypeScript passed. Desktop Chrome confirmed the pinned glass header, hot-pink fill, expanding glow, outlined CTA, and reduced-motion behavior. A separate 390px Chrome check confirmed the pinned header, cart icon, and mobile menu on About with decorative media requests disabled.

The revised Services and Partnerships pages passed the production build. Chrome at 1440px and 390px confirmed artwork loading, service jump links, partner destinations, and no horizontal overflow. Local preview uses port 3053.

Services, Partnerships, and Contact passed lint and static production prerendering. Chrome at 1440px and 390px confirmed routes, images, link destinations, the legacy redirect, no horizontal overflow, and hosted contact form fields. Form delivery was not tested.

About and Starseeds prerendered successfully and passed desktop and mobile Chrome checks. The current About slider places the portrait selectors above the quote, sizes to the active review, and rotates every 10 seconds in view, with an overlapping slide transition. Rotation pauses during interaction and when reduced motion is enabled. The mission heading and copy share the testimonial column. Earlier Chrome checks covered the slider at 1440px and 390px.

The expanded catalog and homepage preview passed lint and TypeScript. Chrome at 1440px and 390px confirmed six homepage products, nine catalog products, loaded cover art, the new Starseeds illustration, and no horizontal overflow.

The earlier five-item Products redesign passed lint and the production build. Chrome at 1440px and 390px decoded all five covers and showed no horizontal overflow. The product URLs matched the live listings, and `/products/page/2` displayed no listings. Checkout was untested. Local Products preview uses port 3049.

The Media redesign passed lint and the production build. Chrome at 1440px and 390px confirmed the short banner, responsive layout, and no horizontal overflow. All ten page images decoded in Chrome. All eight recording IDs matched the live page, and the legacy URL redirected to `/media`. Local production preview uses port 3047.

Earlier homepage checks passed lint and the production build. Chrome at 1440px and 390px confirmed video playback, the full-height opening, header hide/reveal, reduced motion and no horizontal overflow. Desktop signup panel measured 539px including borders. The external Flodesk form timed out during this check. It rendered in an earlier check.

## Next steps

- [ ] Test meditation delivery using an approved test address and check the homepage in mobile Safari.
- [ ] Confirm the production homepage routing and review any Lovable reference screenshots before launch.
- [ ] Connect Products to the catalog API when available.
- [ ] Verify contact form delivery with an approved test submission.
