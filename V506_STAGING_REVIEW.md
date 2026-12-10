# Mommy Jai Portfolio — V5.0.6 Funzzy Crazzy Beauty Lounge Reel

**Status:** Implemented and browser-validated on staging; owner visual acceptance pending. Production unchanged.
**Staging:** https://staging-v506.mommy-jai-portfolio.pages.dev/#brands
**Branch:** `staging-v506` based on `staging-v505`.
**Date:** December 10, 2026, Asia/Manila.

## Owner-supplied source
https://www.facebook.com/share/r/1A2U74y7ET/?mibextid=wwXIfr

Source lookup: Facebook's shortened share link did not initially resolve with the appended `mibextid` parameter in a basic HTTP request. Removing that optional tracking parameter returned an accessible Facebook post and its official Open Graph metadata. The original post URL redirects to Mommy Jai Ferrer's public video post under `facebook.com/mommy.jaiferrer/videos/...`, with **`og:url` = `https://www.facebook.com/reel/1234721428884456/`**. The page's caption specifically names **Funzzy Crazzy Beauty Lounge**, **Non-Bleach Balayage + Brazilian Botox**, and **Dau, Mabalacat, Pampanga**. It includes `#SalonCollab`. No published evidence confirms a paid sponsorship or the contractual terms.

Facebook's published `og:image` displays Mommy Jai smiling and waving inside a car under the source overlay "Fresh hair, happy mommy!" This is the actual source poster, not stock or AI-generated artwork.

## Implemented project

| Field | Value |
| --- | --- |
| Project | Funzzy Crazzy Beauty Lounge |
| Portfolio track | **UGC & Experience-Led Content** |
| Browsing category | **Health & Personal Care** |
| Media format | **Facebook Reel** |
| Main link | https://www.facebook.com/reel/1234721428884456/ |
| Embedded viewer | Facebook video plugin referencing that same canonical Reel URL |
| Audience fit | Moms and audiences in Pampanga interested in salon/personal-care experiences |
| Creator role | Creator-published, on-location salon service storytelling |
| Collaboration | Salon collaboration; published source does not establish payment terms |
| Card summary | Non-Bleach Balayage and Brazilian Botox salon experience |

### Verified original image
- Source: public Facebook `og:image` from the exact linked Reel.
- Locally stored: `assets/storycovers/funzzy-crazzy-reel.webp`.
- Non-generative FFmpeg optimization: 480 × 854 px WebP, **36,026 bytes**.
- SHA-256: `886f7f9858fb6b3da251c0d50e1beb7a6bdb77468fbb9403ead87a98c4c63dca`.
- The image, blurred backdrop, media badge, play icon, accessibility alt text, Campaign details and View project action use the established portfolio component styles.
- Host the verified image within the repository instead of relying on signed Facebook CDN URLs, which can expire.

## Section balance and filtering
- Added the project immediately after Gogi Marami and White-Clover Dental Clinic, producing **three experience projects** in one balanced desktop row. The product section still begins with the **same six** original product projects arranged in two rows of three.
- At desktop and 768px tablet sizes, experience cards share one three-column row; at phone widths they stack vertically.
- Updated the All Categories initial count to **9** (3 experience + 6 product) and the full additional-project inventory to **24**. The Bonakid featured campaign is the 25th overall portfolio project.
- All Categories Show More: **9 → 15 → 21 → 24**.
- Among 24 additional projects: Food, Travel & Experiences **1**; Baby & Kids **8**; Mom Essentials **2**; Health & Personal Care **11**; Home & Living **2**.
- Other existing filter behavior retained; category-specific initial limit is still six, and the health category expands from six to eleven.

## Implementation scope
- New `assets/storycovers/funzzy-crazzy-reel.webp`.
- One new article in `index.html`, using the existing Brand Stories Facebook video modal.
- `script.js`: only two expected numeric changes (total project guard 23→24, initial All Categories 8→9) and explanatory comment adjustment.
- `styles.css`: append-only, explicitly span three equal experience columns above 700px and stack those cards below 701px; no unrelated changes.
- New cache references: `script.js?v=2.2.6-staging`, `styles.css?v=5.0.6-staging`.
- All **24 prior portfolio articles** are present byte-for-byte unchanged.

## Browser and source validation
- Staging homepage, stylesheet, JavaScript and published poster returned HTTP **200**; WebP served with `image/webp`.
- Chrome rendering tested at **1366×768**, **768×1024**, **390×844**, **320×760**, plus 390px reduced motion. Exactly 25 total projects, 24 additional, default nine visible.
- Desktop three-experience card geometry: top coordinates aligned; widths approximately **360px each**. At tablet 768px, all three share equal approximately **229px** widths. At 390px mobile, cards stack at full available width.
- Featured/new gallery filters: Food 1; Baby 6→8; Mom 2; Health 6→11; Home 2. All resets to nine.
- Show More progression **9→15→21→24**.
- New View project CTA opens the Facebook viewer with the correct Funzzy Crazzy title, `https://www.facebook.com/plugins/video.php` URL encoded with the verified Reel URL, and correct original-post fallback. Closing restores focus to the invoking footer link.
- All **25/25** project thumbnails decoded successfully. No horizontal document overflow or runtime JavaScript exceptions.
- Screenshots visually inspected in desktop and mobile Chrome.
- Source-integrity regression: all 24 previous project-card HTML blocks preserved byte-for-byte; JS only approved adjustments; CSS append-only with balanced delimiters and valid JS syntax.
- Staging remains private to review and not deployed to production. Production `main` SHA remains `8e0190a6f6e16b78fdb3f8de09f1dc080f9f7176`.

## Release gates
- Owner review on physical phone and desktop and any desired assistive-technology testing.
- Facebook plugin playback remains provider-controlled; modal wiring and canonical URLs passed, but cross-user video playback availability was not guaranteed.
- No actual Formspree inquiry submission was performed during this project addition.
- **No production promotion authorized or performed.** An eventual approved release should retain rollback history, restore production indexing and appropriate asset versions, and smoke-test media, filters, navigation and contact form submissions.
