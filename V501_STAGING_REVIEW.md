# Mommy Jai Portfolio — V5.0.1 Remove Redundant Post Links

**Status:** Implemented and Chrome-validated on staging. Owner review pending. Production unchanged.
**Preview:** https://staging-v501.mommy-jai-portfolio.pages.dev/#brands
**Source branch:** `staging-v500`
**Implementation branch:** `staging-v501`
**Date:** December 10, 2026 (Asia/Manila)

## Approved UX change

Project cards now follow a single-purpose action hierarchy:
1. Image and project overview, with a clickable image.
2. Native **Campaign details** disclosure containing information only.
3. Prominent **View project** footer, opening the relevant media viewer.

Published source links belong inside the viewer, not Campaign details. Gogi Marami has one additional piece of published content, so its viewer presents **View original post** (Facebook video) and a separate **View companion photo post** (Facebook photo post). The second link is secondary and appears only when Gogi Marami is the active campaign.

## Implementation

- Removed **20 duplicate source anchor elements** in 19 disclosure panels (18 projects with one source plus Gogi's two sources), preserving all campaign facts and the 19 original **View project** actions.
- Added `data-companion-post="https://www.facebook.com/share/p/1DcKsnskfS/"` only to the Gogi Marami article, retaining the already-published companion link unchanged.
- Added `#viewer-companion` in the Featured Work dialog, with a 46px minimum tap target, subtle outlined styling, `target=_blank`, and `rel=noopener noreferrer`.
- Updated the shared campaign viewer's display logic to show the companion only for a trusted Facebook photo-post URL and to remove its URL and hide it when any other project becomes active. Previous/Next navigation resets this state. The current viewer's main `View original post` and media-playback fallback links remain unchanged.
- Removed a now-dead `.case-source` opener from the Featured Work controller. Both full-card and footer-open interactions continue to trigger the existing viewer and restore focus after closing.
- Kept the Brand Stories modal architecture and original-post links unchanged.
- Matched the width of the two Gogi viewer actions (solid main CTA, outlined companion CTA). No new dependencies or external costs.
- Versioned assets: `styles.css?v=5.0.1.1-staging` and `script.js?v=2.2.1-staging`. Staging homepage still includes `noindex,nofollow`.

## Verification

- **Repository:** 19 projects, 19 Campaign details disclosures, **zero links inside those details**, and 19 final View project actions. Exactly one `data-companion-post` and one modal companion anchor. JavaScript syntax and CSS block balancing passed.
- **Cloudflare Pages:** Staging homepage and assets returned HTTP 200. The current homepage references the final v5.0.1.1 stylesheet and v2.2.1 script. Production still serves the unchanged v4.7 baseline.
- **Chrome browser simulation:** 1366×768 desktop, 768×1024 tablet, 390×844 mobile, 320×760 narrow mobile, and 390px reduced-motion profile. No horizontal overflow, no runtime JavaScript exceptions, sticky category filters retained.
- Gogi Marami Campaign details expands to four informational facts with no clickable post links. Footer View project opens the Featured Work dialog and restores focus on close.
- Gogi's viewer displays the original Facebook video URL and its verified companion Facebook photo URL in separate links. The companion has a 46–47px hit area and opens in a new tab.
- Navigating from Gogi to Bonakid or Little & Grown hides the companion and removes its href; navigating back shows the correct Gogi companion link again.
- White-Clover Dental Clinic still opens the Brand Stories viewer with the correct original TikTok post.
- Filters retained expected 6/3/5/2/6/2 initial category counts. Show More still reveals 6→12→18; all 19 images decoded.
- Chrome visual screenshots confirmed that original and companion controls are reachable in the right desktop pane and through vertical scrolling on mobile.

## Remaining gates

Production was **not changed**, and there is no authorization in this request to deploy it. Owner should check visual behavior on physical iPhone and desktop. Third-party Facebook/TikTok embedded playback cannot be guaranteed. The Formspree inquiry receipt path and assistive-technology behavior were not independently retested during this CTA cleanup. For a production promotion, follow the existing launch SOP: restore indexing, preserve rollback commit, exclude staging documents and perform post-release media/form smoke tests.
