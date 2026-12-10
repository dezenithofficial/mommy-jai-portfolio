# Mommy Jai Portfolio — V4.9.2 Authentic Source Cover Upgrade

**Status:** Staging complete, owner review required. Production is unchanged at V4.7.  
**Preview:** https://staging-v492.mommy-jai-portfolio.pages.dev/#work  
**Branch:** `staging-v492` (derived from the accepted V4.9.1 staging branch `staging-v491`).  
**Date:** December 9, 2026 (Asia/Manila).  
**Scope:** Replace 12 typography-only cards in the unified Explore More Work gallery with authentic post imagery; preserve Bonakid flagship and all 6 existing curated images.

## Verified asset provenance and selection limits
- All source images came directly from each linked, publicly available creator-published TikTok/Facebook post: no stock images or generated imitations.
- **10 TikTok posts:** official `originCover` images from each original post's public page metadata. These are published video-cover stills, not arbitrary new timestamps selected after full video playback.
- **M2 Veggie Drink:** original published Facebook Reel's `og:image` poster.
- **Nestlé Cerelac:** original published Facebook post's `og:image` photo; it is a photo post, not a video frame.
- Direct TikTok MP4 retrieval was denied with HTTP 403 for the attempted available video stream. The remaining TikTok post metadata did not expose public playable video URLs. Therefore, this release **does not claim a custom best-frame comparison across each video**. If the owner prefers specific video timestamps, request the original exported videos for those cards rather than bypass restrictions.
- Original source images were resized/converted non-destructively to 480px-wide WebP, preserving text, faces and brand packaging. No new objects or synthetic imagery were created.
- Image files are hosted as immutable project assets under `assets/storycovers/`, not through expiring third-party signed URLs. Total 12 WebP assets: **381,330 bytes (~372 KiB)**.
- Poster treatment: preserve full vertical source frame, use a softened copy of that same image behind it for lateral fill, and position brand title below the image. Maintain lazy loading and asynchronous image decoding.

| Published work | Asset | Source evidence |
| --- | --- | --- |
| White-Clover Dental Clinic | `white-clover.webp` | TikTok post 7714997501610282260, originCover |
| Creamsilk | `creamsilk.webp` | TikTok post 7704734814020177172, originCover |
| Momotaro | `momotaro.webp` | TikTok post 7704348438070054196, originCover |
| LactaGlow | `lactaglow.webp` | TikTok post 7695309493206256917, originCover |
| Punaas | `punaas.webp` | TikTok post 7697656920609541397, originCover |
| Red Seal | `red-seal.webp` | TikTok post 7694288854446116117, originCover |
| Chef Aybs | `chef-aybs.webp` | TikTok post 7696866273837223188, originCover |
| Linis Kubo | `linis-kubo.webp` | TikTok post 7696923492171746561, originCover |
| Lip Busy Care | `lip-busy-care.webp` | TikTok post 7697001655836937492, originCover |
| Daily Plus | `daily-plus.webp` | TikTok post 7699162518375124245, originCover |
| Nestlé Cerelac | `cerelac.webp` | Facebook published photo, original post og:image |
| M2 Veggie Drink | `m2.webp` | Facebook Reel 1872827670734858, official og:image |

## Content integrity review
- **Lip Busy Care:** the linked TikTok video shows a green **Lite Balance fruit and veggie tea** pack and its description discusses a 13-in-1 plant blend, not a lip care product. The project subtitle was corrected to "Lite Balance fruit and veggie tea feature." The legacy brand label "Lip Busy Care" and broad Personal Care category are retained pending owner verification; review these before production promotion.
- **Linis Kubo:** the linked video actually features a foldable storage organizer; subtitle updated from generic "Home care product story" to "Foldable storage organizer feature."
- The Cerelac photo is a gifted PR-package display, **not evidence the baby consumed the product**. No infant-feeding results are claimed.

## Implementation
- Preserved the existing `staging-v491` 19-project inventory: Bonakid Editor's Select + 18 filterable work cards (6 image-led curated projects + 12 upgraded image cards).
- Maintained five category filters, six-at-a-time Show More, keyboard focus progression and the existing separate project/Brand Stories viewers with original external source links.
- New source images are accessible via descriptive `alt` attributes; `loading="lazy"`, `decoding="async"`, and explicit width/height for predictable layout.
- No additional commercial spend or external visual-generation service.

## QA — December 9, 2026
- Cloudflare staging homepage and sampled local images served HTTP 200, `image/webp` for images.
- Headless Chrome viewports: 320px, 390px, 540px, 768px, 1440px and 390px reduced-motion emulation. No horizontal document overflow or JS runtime exceptions.
- At 390px mobile and 1440px desktop, all **12 of 12** image sources decoded to valid dimensions (10 × 480×854, 1 × 480×600, 1 × 480×596).
- The first six published projects still display on initial load; pagination and source metadata remain intact.
- Baby & Kids filter shows 5 items, 3 upgraded photo cards. Mom Essentials source viewer opens M2's original Facebook Reel and shows `01 / 02` within that category.
- Preserved Bonakid, previously featured campaign images, contact form endpoint, staging `noindex, nofollow`, and live production isolation.
- Screenshots visually inspected for 390px mobile and 1440px desktop.
- **Not verified**: full manual best-frame review from inaccessible videos, public platform video playback for all viewers, real-device/assistive technology acceptance and live Formspree delivery.

## Release policy
**Staging only.** Obtain owner visual acceptance and resolve the "Lip Busy Care" label/category if necessary. Before promoting to production, restore indexable robots on home/privacy and production asset versions; exclude staging-only QA documents. Verify all asset paths, media links, UI, and form behavior on the final Cloudflare domain. Preserve rollback history.
