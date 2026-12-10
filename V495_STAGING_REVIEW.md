# Mommy Jai Portfolio — V4.9.5 Thumbnail & Media Label Consistency

**Status:** Implemented and browser-validated on staging; owner visual acceptance required. Production unchanged at Version 4.7.
**Preview:** https://staging-v495.mommy-jai-portfolio.pages.dev/#work
**Branch:** `staging-v495`, based on Version 4.9.4 staging.
**Date:** December 10, 2026 (Asia/Manila).

## Owner-requested decisions
- **Only two top-right icon types:** play triangle for all video/Reel formats, stacked-picture icon for Facebook photo posts and image carousels. Remove every arrow from thumbnail art itself. "View project" text CTA arrow is retained below the image.
- **One bottom-left platform/type badge on every image:** consistent background, border radius, type scale, offsets and positioning.
- **Uniform thumbnail framing:** same height for all 18 gallery cards at each responsive breakpoint; consistent contain positioning, soft background derived from the exact same original source image, visual overlays and safe-area spacing. No unrelated stock assets, synthetic replacements, image edits, or forced source-image crops.
- Preserve Bonakid as the independently featured spotlight; apply the same media-type cue and badge to its thumbnail without removing the editorial "Featured Campaign" marker.

## Verified media-format taxonomy
| Label | Icon | Projects |
| --- | --- | --- |
| FACEBOOK REEL | Play | Bonakid Pre-School 3+; M2 Veggie Drink |
| FACEBOOK VIDEO | Play | Gogi Marami Korean BBQ |
| TIKTOK VIDEO | Play | Urban Home, White-Clover Dental Clinic, Lab On Hair, Colgate, UniLove, Creamsilk, Momotaro, LactaGlow, Punaas, Red Seal, Chef Aybs, Linis Kubo, Lite Balance, Daily Plus |
| FACEBOOK CAROUSEL | Image | Little & Grown |
| FACEBOOK POST | Image | Nestlé Cerelac |

These classifications use existing source URLs and the established photo/video descriptions. The labels do not make any statement about whether a campaign was paid, gifted, hosted or a product exchange.

## Implementation summary
- HTML attributes `data-media-format=video|image` and `data-media-label` on all 19 projects for an explicit auditable format contract.
- Every art container now has one standard `media-cue` SVG at top-right and one `media-format-badge` at bottom-left; original format-specific platform decorations and story-card arrows are replaced. Legacy gallery content/category tags are hidden from image overlays only; descriptive content remains in the card body and modal.
- Unified 245px image-stage height on desktop (185px for narrower two-column layouts, and responsive 228–274px single-column image stages at narrow-phone breakpoints). Original content is fully contained, with a matching-source blurred backing image instead of arbitrary cropping.
- Existing campaign/source thumbnails are retained verbatim (all 19 image paths unchanged). No image assets were rewritten or replaced. No new dependencies or commercial costs.
- Existing gallery filters, 6→12→18 progressive display, source links, Featured Campaign and Brand Stories viewers, contact form and site motion preserved.
- Home and privacy remain `noindex,nofollow` on staging; CSS version `styles.css?v=4.9.5-staging`. JavaScript unchanged from Version 4.9.4.

## QA — headless Chrome emulation
- **Viewports:** 320, 390, 540, 768 and 1366 CSS pixels; separate 390px `prefers-reduced-motion:reduce` check. No document horizontal overflow; no JavaScript exceptions.
- **Full inventory:** 19 projects = 17 playable-video formats + 2 image formats. All 19 badges match the declared format; all top-right icons match video/image type. The standalone Bonakid retains its flagship role.
- **Geometry:** all 18 gallery artworks share the same computed height at each viewport; badge and icon safe-area offsets checked for every visible item. All 18 gallery source images decoded successfully when expanded at 390px and 1366px.
- **Functional regression:** all five category counts and All Categories state remain correct: 3 Food/Travel/Experiences, 5 Baby/Kids, 2 Mom Essentials, 6 Personal Care, 2 Home/Living; 18 additional projects in total, Bonakid separate.
- **Show More:** two batches expose 6→12→18 on mobile and desktop.
- **Media viewers:** Little & Grown (Facebook image post/carousel) and M2 Veggie Drink (Facebook Reel) opened in the preserved existing viewer on both mobile and desktop, using their original embed URLs.
- **Source integrity:** compared Version 4.9.4 and Version 4.9.5: all 19 projects retain original order, original published source links, and their original thumbnail image files. Original `script.js` byte identity confirmed; stylesheet delimiter validation passed.
- **Live deployment:** Cloudflare Pages staging responds HTTP 200 with new CSS. `main` still serves Version 4.7, indexable. The staging branch is isolated.
- **Visual review:** captured and inspected real Chrome-rendered mobile (390px) and desktop (1366px) image grids; shared icon size, bottom badges and non-destructive source-photo framing confirmed.

## Remaining production-release gates
- Real iPhone/Android and accessibility assistive-tech interaction testing not completed.
- Individual social-platform embeds are controlled by TikTok/Facebook; their unrestricted playback cannot be guaranteed for every viewer.
- No actual Formspree inquiry submission was made, so successful receipt/delivery remains untested in this pass.
- Before promoting to production, obtain owner approval, restore indexable home and privacy robots tags and production asset versions, exclude staging-only QA documents, retain rollback history, and run live-site smoke tests.

**No production promotion has been authorized or performed.**
