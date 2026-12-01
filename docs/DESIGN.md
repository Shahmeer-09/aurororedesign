---
name: Aurora Luna Star
description: The Aurora Luna Star site design in dark plum and warm gold.
colors:
  background: "#19121d"
  surface: "#241a2a"
  foreground: "#f5eef3"
  muted: "#c9bdca"
  accent: "#e2c58c"
  accent-hover: "#f2d9a7"
  accent-ink: "#201822"
  purple: "#7800c2"
  purple-hover: "#891be3"
  line: "#392e40"
  control-line: "#857389"
typography:
  display:
    fontFamily: "Adamina, Georgia, serif"
    fontSize: "clamp(4rem, 6.5vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Adamina, Georgia, serif"
    fontSize: "clamp(2.65rem, 5.5vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Open Sans, sans-serif"
rounded:
  panel: "1rem"
  feature-panel: "0.5rem"
  field: "0.5rem"
  control: "0.5rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1.25rem"
---

# Design

## Overview

The homepage opens with Aurora’s original video, centered title artwork, and overlay menu. Below the hero, the supplied HTML concept sets the editorial composition with ivory, warm paper, lilac, and plum sections. The live page uses the app’s configured Adamina and Open Sans.

| Section | Composition and visitor action |
| --- | --- |
| Introduction | Follow a short strip of client quotes with a Starseeds checklist and Aurora’s arched portrait and introduction. |
| Method and sessions | Set Alchemy, Alignment, and Ascension as ruled rows. Show private sessions as three arched meditation photo cards with booking or inquiry links. |
| Fear Clear | Pair the meditation cover with the existing Flodesk signup on a lilac surface. |
| Offerings and retreat | Show three products in matching arched cards, link to the full shop, and keep both reservation options in a separate purple retreat spread. |
| Client stories and closing | Pair an attributed quote with client portraits, then offer booking and the free meditation. |
| Homepage footer | Use the compact four-column directory from the HTML concept on #4E2F67, with the copyright below a fine rule. |

## Guidelines for new pages

- **Choose the opening based on the page’s purpose.** Place the overlay menu above a portrait, working photograph, featured recording, shop feature, or contact composition.
- **Build the page body on plum.** Use the shared `wrap` container and `section-space` utility from [globals.css](../src/app/globals.css). Alternate open text sections with image-led sections and use fine borders to separate lists or content groups.
- **Use gold to guide attention.** Set large headings in Adamina and keep descriptions and controls in Open Sans. Use muted plum-gray for supporting copy and warm gold for primary actions and keyboard focus.
- **Reuse the site controls.** Start with the shared [SiteHeader and SiteFooter](../src/app/_components/site-chrome.tsx). Use the shared [Button and ButtonLink](../src/components/button.tsx) for actions, the outline variant for secondary actions, and gold text links for inline navigation.
- **Frame imagery according to its purpose.** Use simple frames for photography and artwork. Existing service and partner portraits may use an arch. Where text overlaps footage or artwork, darken the image only as much as needed for readability.
- **Design the mobile reading order.** Stack most desktop columns below 768px and place the heading, key copy, and action before supporting artwork when that helps visitors act. Verify keyboard focus, reduced motion, and horizontal fit at narrow widths.

## Colors

Primary actions use a flat gold fill and dark plum text. Secondary actions use a neutral outline. Use warm white for headings, muted plum-gray for body copy, and gold for links and focus rings. Maintain this palette through the shared variables in [globals.css](../src/app/globals.css), including the embedded Flodesk form.

## Typography

Display text and quotations use Adamina at regular weight. Body text, navigation, and actions use Open Sans. Homepage display headings use deep purple italic emphasis on light surfaces and lavender on purple. Primary actions on light surfaces use the same #4E2F67 as the retreat and footer. Interior titles align to the content edge.

## Layout

Content uses a centered 72rem maximum container; the full navigation header can extend to 100rem. Section spacing ranges from 4rem to 8rem. The same menu opens at all widths. Section grids become a single column below 768px.

The [homepage stylesheet](../src/app/home.css) uses a centered 70rem container and converts split sections to a single column below 901px. The original hero overlaps the opening quote strip on scroll. Reduced motion keeps its poster visible and the sections in normal flow.

Use the star field on Starseeds. Keep other openings focused on the subject of the page. Closing actions belong to the relevant section. Photo CTAs have a moderate minimum height on desktop and grow with their content.

The About body pairs a garden portrait with Aurora’s bio and includes the mission and client stories. Services pairs a session index and singing-bowl photograph with the three booking or inquiry entries. Starseeds introduces the practice alongside original artwork. Media features one recording with an on-demand player and seven more direct links. Products uses one ivory cover grid for the two retreat payment options and the recording catalog. Contact uses a warm white surface with a soft blush tint, a garden portrait, and the hosted form. The portrait sits under an oversized Contact wordmark and aligns with the form’s bottom edge on desktop. The introduction leads on mobile.

## Elevation & Depth

Use adjacent shades of plum and fine rules to separate sections. A dark overlay keeps the homepage copy readable over the original video.

## Shapes

The homepage uses portrait arches, softly rounded meditation artwork, and pill-shaped actions.

## Components

The shared header places the Aurora mark on the left and Menu on the right. The wordmark overlays the footage on Home and the hero image on the five pages with an EditionHero. The menu sheet also uses the wordmark. Two sliding panels reveal large Adamina links on ivory. On desktop, hovering or focusing a destination changes the facing photograph. Mobile uses the entire sheet for links. Escape and Close restore focus to the trigger.

Buttons pair 16px line icons with medium-weight Open Sans labels. Primary hover lightens the gold fill. Secondary hover raises the plum surface one step. Keyboard focus uses a 2px gold outline offset by 5px. Reduced-motion preferences disable button motion. Form controls keep visible labels, dark plum fills, and a 2.875rem minimum height. The signup action spans the form width.

The document uses native smooth anchor scrolling and a slim purple scrollbar. Reduced-motion preferences use immediate scrolling and the homepage poster.

Selected interior-page introductions, product listings, and portraits reveal once after entering 64px into the viewport, using a 240ms fade and an 8px rise. Content renders visible before JavaScript. Below-fold elements are prepared after hydration. Elements already in view on page entry and visitors with reduced motion get the static presentation. Keyboard focus immediately reveals a group.

Product details open on ivory with the original cover beside the title, format, price, and shop link. On mobile, the title precedes the cover. Descriptions with a program list pair the overview with the list in a blush panel. On narrow screens the list follows the overview in reading order. Shorter descriptions use a centered reading column.

The root layout owns the footer. The homepage footer sizes to its content and groups links under Explore, Sessions, and Connect beside the brand. Inner pages use a compact mark with Aurora’s introduction, linked photos, navigation, and socials. Their hero and footer imagery moves with scroll when motion is enabled. Inner pages close with a berry-to-plum copyright strip.

## Asset sources

- The archived twilight cloud reference is by Ludvig Hedenborg. [Pexels photograph](https://www.pexels.com/photo/fluffy-purple-and-dark-clouds-in-the-sunset-light-9465354/)

- The homepage loop and fallback poster use Aurora Luna Star’s [original hero video](https://auroralunastar.com/wp-content/uploads/2020/09/logo-animation.mp4).
- [Aurora Luna Star](https://auroralunastar.com/) supplies factual copy, wordmark, testimonial.
- The updated portrait comes from Aurora’s [About page](https://auroralunastar.com/about/).
- [Muse preview](https://muse.ai/s/aurora-luna-star-redesign-preview-xfxs6lhxf8hmwv/MzETePr_oF0QTxlk_XtlKJxkzxgBbYJOW9XYjcIHrGg) and the supplied screenshots guide typography, palette, and content hierarchy.


## Background references

- Pink clouds by Xinyi Wen, used in the footer. [Unsplash](https://unsplash.com/photos/pink-clouds-filling-the-sky-qjCHPZbeXCQ)
- Gray and white marble by Swati B, saved for later. [Unsplash+](https://unsplash.com/photos/a-gray-and-white-marble-texture-background-PiueVZnO17o)
- Pink and purple stone texture by Erika Löwe, saved for later. [Unsplash](https://unsplash.com/photos/a-pink-and-purple-background-with-a-grungy-effect-gi7JKGndUL4)

- Pink fur texture by Alexander Grey, used in Fear Clear with a light blush wash. [Unsplash](https://unsplash.com/photos/a-close-up-of-a-pink-fur-texture-dG9fUG0Jpos)

- Homepage session photography uses [Alina Chernii’s forest meditation](https://www.pexels.com/photo/woman-meditating-in-forest-17943267/), [Antoni Shkraba’s sound meditation](https://www.pexels.com/photo/photo-of-a-person-playing-a-tibetan-singing-bowl-near-a-woman-6252142/), and [Magicbowls’ singing bowl detail](https://www.pexels.com/photo/healing-music-3544322/) under the [Pexels License](https://www.pexels.com/license/).
