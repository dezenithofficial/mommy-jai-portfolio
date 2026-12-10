# Mommy Jai Portfolio — V5.0.0 Footer Order & CTA Spacing

**Status:** Implemented and browser-validated on staging. Owner review pending; production unchanged.
**Preview:** https://staging-v500.mommy-jai-portfolio.pages.dev/#brands
**Branch:** `staging-v500`, derived from `staging-v499`.
**Date:** December 10, 2026 (Asia/Manila).

## Approved requirement
Reverse the previous project-card footer hierarchy. Every project must display its native **Campaign details** disclosure first, then **View project** as the *last* card action. Where two published-content links are present (the Gogi Marami Reel and companion photo post), increase the space between those links, keep tap targets usable, and allow responsive wrapping.

## Implementation
- Restructured the action region for all 19 project articles, including the Bonakid flagship: removed the inline `View project` text from within the image/title anchor and added a semantic, keyboard-focusable `<a class="portfolio-project-open">` inside the final `<div class="portfolio-project-footer">` **after** each `<details class="campaign-details">`.
- Each footer link uses exactly the same project source URL as the original card opener, preserves `aria-haspopup="dialog"`, and retains fallback new-tab behavior when a third-party media embed is unavailable.
- The original full image/title surface remains clickable and continues opening the corresponding modal.
- Extended the existing Featured Campaign viewer's opener bindings to include the new footer links. Extended the Brand Stories viewer similarly, maintaining its original filtered navigation and restoring focus to the *actual triggering link* when closing a modal.
- Wrapped original source links in a semantic `campaign-source-links` group **inside** each Campaign details disclosure. Gogi Marami retains both original external URLs and source-link text unchanged: `Watch the published Reel` and `View companion photo post`.
- On desktop the two Gogi links share a row with **16px horizontal spacing**; on mobile they wrap naturally with **12px horizontal and 8px vertical gaps**. Both links have measured 44px tap heights.
- Footer uses a subtle rose-beige surface from the existing brand palette, one emphasized `View project` action per card, 44px minimum link hit target (46px at narrow-mobile breakpoint), 8–12px outer insets, strong focus-visible outline, and optional subdued hover treatment. Reduced-motion rules preserve accessibility.
- Reduced excess empty space in the shorter card bodies, while retaining aligned disclosure and footer rows across different formats.
- Changes are limited to `index.html`, `styles.css`, and `script.js`. Staging CSS/JS cache versions `5.0.0-staging` and `2.2.0-staging`. No external libraries, paid services or new assets.

## Validated browser behavior
- Headless Chrome viewports: **1366×768 desktop, 768×1024 tablet, 390×844 mobile, 320×760 narrow mobile and 390×844 reduced-motion**.
- Static inventory: 19 projects, **19 native Campaign details disclosures**, **19 final View project footer links**, all original linked-post URLs, 19 original thumbnails and all category/media assignments preserved. No old inline View project spans remain.
- DOM checks: all 19 articles follow image/title anchor → Campaign details → final project footer. Every visible card's footer aligns at its bottom, and all visible project CTA hit targets are at least 44px tall. No page horizontal overflow.
- Gogi Marami details opened with both source links present and accurate. Actual measured source-link horizontal gap **16px** on 1366px desktop; 390px mobile wraps with **8px vertical separation**. Both source links provide 44px tap targets. At 390px computed horizontal gap is **12px** if space permits.
- Footer actions correctly open Gogi Marami in the Featured Campaign viewer and White-Clover Dental Clinic in the Brand Stories viewer, and closing the viewers returns keyboard focus to the respective clicked footer link.
- Existing category filters remained correct across all five categories; initial 6 items and progressive Show More **6→12→18**; all **19/19** original images decoded.
- Browser JavaScript exception list empty. CSS delimiter balance and JavaScript parsing passed. Desktop/mobile screenshots and expanded Gogi campaign details were captured and visually inspected.
- Production `main` SHA remains `8e0190a6f6e16b78fdb3f8de09f1dc080f9f7176`. Staging `noindex, nofollow` preserved.

## Release gates
- Owner review of the actual desktop and mobile staging preview.
- Physical-device/assistive-technology validation beyond simulated headless browser checks.
- TikTok/Facebook playback reliability and actual Formspree message delivery were not retested; third-party playback may vary by browser and account.
- No production promotion authorized. For a future approved release, restore production indexing, use production cache keys, exclude staging-only QA docs and retain rollback history before post-deploy smoke tests.
