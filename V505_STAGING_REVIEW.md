# Mommy Jai Portfolio — V5.0.5 Five Published TikTok Projects

**Status:** Implemented and browser-validated on staging; owner acceptance pending. **Production unchanged.**
**Preview:** https://staging-v505.mommy-jai-portfolio.pages.dev/#brands
**Source branch:** `staging-v504`
**Target branch:** `staging-v505`
**Audit date:** December 10, 2026 (Asia/Manila)

## Owner request
Add five supplied TikTok videos to the Mommy Jai commercial creator portfolio:
- https://vt.tiktok.com/ZSGLY3sEd/
- https://vt.tiktok.com/ZSGL2YcTE/
- https://vt.tiktok.com/ZSGL2Bfmn/
- https://vt.tiktok.com/ZSGL2GWAX/
- https://vt.tiktok.com/ZSGL27gEa/

Each link was directly resolved to a published video by **@jai_bentor**. The public TikTok page's `webapp.video-detail.itemInfo.itemStruct` metadata confirmed the post ID, caption, author, video format and its official `video.originCover`. Every resulting card links to the exact canonical TikTok post and uses the locally optimized **actual published TikTok video cover**, not stock imagery or synthesized/edited creative.

## Verified source inventory

| Supplied link suffix | Actual published video ID | Card title | Portfolio category | Arrangement evidence |
| --- | --- | --- | --- | --- |
| `ZSGLY3sEd` | `7714163290103975189` | Cuddly Baby Wash | Baby & Kids | Public caption thanks Cuddly for sending the wash set; gifted PR identified |
| `ZSGL2YcTE` | `7714019925974682901` | Sangobion Low Blood Mirror | Health & Personal Care | Low Blood Mirror health-awareness video; financial or usage-rights arrangement **not assumed** |
| `ZSGL2Bfmn` | `7712918841256398086` | SKINdough The Moisturizer | Health & Personal Care | Breastfeeding-mom skincare story; paid/affiliate status **not assumed** |
| `ZSGL2GWAX` | `7714565885918334209` | Moose Gear Baby x Bluey | Baby & Kids | Public caption identifies product as sent in a PR kit |
| `ZSGL27gEa` | `7716963137412484353` | Infantino Premium Tape Diapers | Baby & Kids | Creator-presented mom/baby product video; contractual arrangement **not assumed** |

### Accuracy guardrails
- Sangobion's published post explicitly says the Low Blood Mirror is for *preliminary self-assessment only* and recommends consultation with a doctor or pharmacist. The portfolio uses a measured **iron-awareness** description, not diagnostic or therapeutic claims.
- Other product descriptions indicate what the creator **featured**, without independently endorsing durability, medical efficacy, diaper protection duration, or any other product performance claim.
- Only Cuddly and Moose Gear use the "Gifted PR" viewer status, grounded in their published captions. No unverified paid-campaign, affiliate, licensing, or brand-owned-UGC relationship is claimed for the other three.

## Asset inventory
All five `originCover` images were downloaded directly from the corresponding verified public TikTok video page and optimized non-generatively with FFmpeg at 480×854 WebP, source aspect ratio retained. Combined size: **179,304 bytes** (~175 KiB).

- `assets/storycovers/cuddly-baby-wash.webp` — 42,348 B; SHA-256 `380f5ec54b5ac08c5e022fb5165aa09abee095cd1a569b5ef0c523042f4354b2`
- `assets/storycovers/sangobion-low-blood-mirror.webp` — 31,288 B; SHA-256 `c1df10f870891896287d728cf369685c125942970fd68b1603cdeceba2ff1257`
- `assets/storycovers/skindough-moisturizer.webp` — 33,190 B; SHA-256 `5c4d1c195b733e1f3c4f672d786cb1838a48e25bff9f71432e1a5f19745e71a9`
- `assets/storycovers/moosegear-bluey.webp` — 41,602 B; SHA-256 `dd6e2c60b93bd03ecb55e0fc2b02dfff722b3fb03d97e9c0978a7ee943a701f1`
- `assets/storycovers/infantino-tape-diapers.webp` — 30,876 B; SHA-256 `5fad6f18b4fdc24c18435b7daa975fbcf0b28a85dc8ace87602fa27aafc7a706`

The local copies avoid expiring social-media CDN URLs. All thumbnails and their soft background treatments use the same source cover.

## Portfolio changes
- Inserted five source-verified TikTok video cards in the **Product & Brand Collaborations** track, **after the existing initial six product projects**, preserving the owner-approved initial balance of **2 experience stories + 6 product stories**.
- Preserved every previous article in its existing order, including Bonakid's spotlight. No previous project text or image was modified.
- Total: **24 projects overall** (one Bonakid flagship, 23 additional).
- Revised the All Categories pill, default counter and gallery supporting description from 18 to 23 additional projects.
- Categories among the **23 additional projects**: Food, Travel & Experiences **1**; Baby & Kids **8**; Mom Essentials **2**; Health & Personal Care **10**; Home & Living **2**.
- Kept the existing format badge, play icon, native "Campaign details" disclosure, full-width "View project" footer, accessible alternative text, canonical source link and TikTok player modal for every new card.
- Existing content-rights copy now qualifies arrangement statements as documented/confirmed rather than implying all relationships are paid or contractually verified.
- The source change to JavaScript is limited to raising the gallery item-count guard from **18 to 23**; category/filter, viewer, header and CTA behavior otherwise unchanged.
- Cache busting: `script.js?v=2.2.5-staging`. No CSS edits or additional libraries. Source: `staging-v504`.

## Validation
- **Network / deployment:** Cloudflare Pages staging homepage and five new WebP assets returned HTTP **200**. Content-Type for each cover is `image/webp`.
- **Static content integrity:** all 19 old projects remain byte-for-byte identical in their individual article blocks; 5 new unique TikTok IDs; all source links match verified canonical posts. The shared CSS and all previous visual styles remain unchanged.
- **Browser environment:** real headless Chrome at desktop 1366×768, tablet 768×1024, mobile 390×844, narrow mobile 320×760 and reduced motion at 390×844.
- **Gallery default:** 8/23 additional cards visible; exactly 2 experiences + 6 pre-existing featured products. Section headings and scroll-aware category controls preserved.
- **Show More:** **8 → 14 → 20 → 23**. Remaining counts update accurately.
- **Category filters:** Food 1; Baby & Kids **6 → 8**; Mom Essentials 2; Health & Personal Care **6 → 10**; Home & Living 2; selecting All again restores 8.
- **Modal behavior:** all five new `View project` controls open the correct TikTok video player URL, show the matching title and original post link, and restore focus on close. The Cuddly and Moose Gear video viewers display Gifted PR, while the other three do not falsely acquire that label.
- **Media:** all **24/24** project images decoded in desktop and mobile browsers.
- **Layout:** no document-wide horizontal overflow, no runtime JavaScript exceptions, initial product grid balanced. Chrome screenshots captured and visually inspected on desktop and mobile, including newly revealed cards.
- **Production:** `main` still at `8e0190a6f6e16b78fdb3f8de09f1dc080f9f7176` (previous production v4.7). Staging remains `noindex,nofollow`.

### Notes / release gates
- The provider-hosted TikTok player may be blocked by particular browsers, networks or accounts; modal wiring and source URLs passed, but uninterrupted video playback was not guaranteed or tested comprehensively.
- Physical-device, assistive-technology, and actual Formspree inquiry-delivery validation remain separate production release gates.
- **No production deployment is authorized or performed in this task.** Await owner acceptance, then follow normal release SOP: preserve rollback, restore production indexability and asset paths as appropriate, and smoke-test live media, filters and inquiry delivery.
