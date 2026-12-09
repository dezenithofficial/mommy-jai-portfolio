# Mommy Jai Portfolio — V4.9.3 Unified Campaign Viewers

**Status:** Implemented and browser-validated on staging; owner visual acceptance pending.  
**Preview:** https://staging-v493.mommy-jai-portfolio.pages.dev/#work  
**Date:** December 10, 2026 (Asia/Manila).  
**Source:** `staging-v492` (the twelve authentic post thumbnails remain).  
**Production:** `main` unchanged; no production deployment was authorized or attempted.

## Approved design reference and scope
Owner provided two desktop screenshots: Featured Campaigns centered modal (the design reference) versus an older Brand Stories side drawer. Implement a consistent two-column, premium editorial modal for both, without reworking the main gallery or inventing campaign facts.

## Implementation
- Brand Stories now uses **the exact `campaign-viewer` shell and structural CSS classes** as Featured Campaigns: same centered dialog dimensions, header, close control, media-left/details-right layout, typography, section treatments, CTA, navigation and backdrop.
- Desktop shares the same 1080px centered modal width (where viewport permits). Small-screen behavior inherits the same full-screen, vertically scrollable stacked layout.
- Preserved 12 existing TikTok/Facebook source identifiers, viewer behavior, publisher links and fallbacks, category filters, Bonakid flagship and Show More progression.
- The Brand Stories detail panel now renders native semantic `dl` metadata rows: content category, concise project content, creator-published format/role, and collaboration arrangement **only when expressly supported by existing source metadata**. It does not imply paid sponsorship for unverified cases.
- Facebook post and Reel embed URLs are preserved and use the same content-width convention as Featured Campaigns. External source remains available when the provider blocks embedding.
- Removed ~6 KB of obsolete slide-in drawer CSS and animations; no new libraries.
- Addressed rapid close/reopen behavior: delayed modal `close` events cannot blank an already reopened iframe; source-based Previous/Next protects against stale indices; body scrolling unlocks immediately on close.
- Staging styles version: `styles.css?v=4.9.3-staging`; script version: `script.js?v=2.1.4-staging`. Staging `noindex, nofollow` preserved.

## Browser QA (headless Chrome)
- Responsive viewports: **1366×768 desktop, 768×1024 tablet, 390×844 mobile, 320×768 narrow mobile, 390×844 reduced-motion**.
- Featured Campaigns and Brand Stories measured with **identical bounding rectangles, matching header and button heights, same media/detail column proportions, and correct centered positioning** at each viewport.
- Original Featured Campaign viewer continued opening and showing four campaign facts.
- Brand Stories viewer opened White-Clover Dental Clinic TikTok video, showing project metadata and its original player URL. No paid arrangement inferred.
- Verified Nestlé Cerelac's Facebook photo post embed URL and factual Gifted PR disclosure; both appear in the matching shell.
- Verified M2 Veggie Drink Gifted PR facts and category-specific Next navigation to LactaGlow with correct `01 / 02` → `02 / 02` counter.
- All 12 thumbnail cards and 2 modal structures retained. No page-level horizontal overflow or JavaScript runtime exceptions.
- Reduced-motion preference retains a readable viewer and disables the entrance animation. 
- Desktop and mobile screenshot captures inspected: the right metadata panel independently scrolls as in Featured Campaigns; the mobile viewer stacks the media before details.
- Real-device/touch performance, assistive technology, TikTok/Facebook playback across visitor networks, and live Formspree submission are **not independently retested**.

## Production release controls
- Keep `main` unchanged until owner approval.
- If approved, restore production indexing on home/privacy, use production asset-cache versions, exclude staging-only review docs, retain the prior production commit for rollback, and check live contact/inquiry and media interactions after Cloudflare deployment.
