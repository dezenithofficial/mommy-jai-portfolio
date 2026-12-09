# Mommy Jai Portfolio — v4.9.8 Published-Source Thumbnail Audit

**Status:** Staging implementation complete; owner visual acceptance pending. Production unchanged.
**Preview:** https://staging-v498.mommy-jai-portfolio.pages.dev/#work
**Branch:** `staging-v498`, based on accepted-workflow staging `staging-v497`.
**Date:** December 10, 2026 (Asia/Manila).

## Owner requirement

Every project image in the portfolio must be drawn from the content of its **actual linked Facebook or TikTok post**, not a separately composed campaign mockup, AI illustration, unrelated product photograph or stock image. Maintain the previously approved media icons, format badges, original source URLs, galleries and sticky category filter.

## Result: all 19 project thumbnails now source-backed

The initial v4.9.7 audit found six curated projects with prepared/editorial assets that differed from the official published post cover. Seven published-source images (including the Little & Grown photo) were added for this release, and the 12 original-source thumbnails from v4.9.2 were retained. All thumbnail blur/backing effects now reuse the **same linked-post image**.

| Project | Published-source evidence / selection | Local thumbnail |
| --- | --- | --- |
| Bonakid Pre-School 3+ | Facebook Reel `939794215313594`; public video's `og:image` poster | `assets/published/bonakid-published-reel.webp` |
| Gogi Marami Korean BBQ | Facebook video `1194472273011818`; public video's `og:image` poster (meal scene, replaces storefront photo from a separate companion asset) | `assets/published/gogi-published-video.webp` |
| Little & Grown | Facebook linked carousel `story_fbid=1440024724977572`; first published image `1440024798310898`, extracted from the live, publicly rendered Facebook Post embed using Chrome DevTools (original CDN image); **not the older edited carousel composite** | `assets/published/little-grown-published-carousel.webp` |
| Urban Home | TikTok video `7702095610572295444`; official `originCover` in the original public video page | `assets/published/urban-published-tiktok.webp` |
| White-Clover Dental Clinic | TikTok video `7714997501610282260`; official published cover, audited in v4.9.2 | `assets/storycovers/white-clover.webp` |
| Lab On Hair | TikTok video `7703090772916047125`; official `originCover` | `assets/published/lab-published-tiktok.webp` |
| M2 Veggie Drink | Facebook Reel `1872827670734858`; original published Reel poster, audited in v4.9.2 | `assets/storycovers/m2.webp` |
| Colgate | TikTok video `7695758994765368597`; official `originCover` | `assets/published/colgate-published-tiktok.webp` |
| UniLove | TikTok video `7701088748510956821`; official `originCover` | `assets/published/unilove-published-tiktok.webp` |
| Nestlé Cerelac | Facebook photo post; actual original `og:image`, audited in v4.9.2 | `assets/storycovers/cerelac.webp` |
| Creamsilk | TikTok `7704734814020177172`; official cover, audited in v4.9.2 | `assets/storycovers/creamsilk.webp` |
| Momotaro | TikTok `7704348438070054196`; official cover, audited in v4.9.2 | `assets/storycovers/momotaro.webp` |
| LactaGlow | TikTok `7695309493206256917`; official cover, audited in v4.9.2 | `assets/storycovers/lactaglow.webp` |
| Punaas | TikTok `7697656920609541397`; official cover, audited in v4.9.2 | `assets/storycovers/punaas.webp` |
| Red Seal | TikTok `7694288854446116117`; official cover, audited in v4.9.2 | `assets/storycovers/red-seal.webp` |
| Chef Aybs | TikTok `7696866273837223188`; official cover, audited in v4.9.2 | `assets/storycovers/chef-aybs.webp` |
| Linis Kubo | TikTok `7696923492171746561`; official cover, audited in v4.9.2 | `assets/storycovers/linis-kubo.webp` |
| Lite Balance | TikTok `7697001655836937492`; official cover, audited in v4.9.2; legacy asset filename retained to avoid unnecessary migrations | `assets/storycovers/lip-busy-care.webp` |
| Daily Plus | TikTok `7699162518375124245`; official cover, audited in v4.9.2 | `assets/storycovers/daily-plus.webp` |

### Source retrieval limitations and editorial policy
- TikTok did **not** expose a publicly downloadable MP4 for the tested new videos. These replacements are verified **official published video covers** from `originCover`, not an invented best-frame selection from every video timestamp.
- Facebook videos yielded public `og:image` posters tied to the exact canonical media IDs.
- Little & Grown's direct Facebook post URL initially blocked server-side HTTP access. The portfolio's embedded Facebook viewer, however, rendered the exact carousel under the post ID. Chrome DevTools inspected its cross-origin iframe **without bypassing an access barrier** and retrieved the first original photo's CDN URL. That publicly served file was 261×296 px. It was enlarged with a non-generative Lanczos resize and encoded to 480px-wide WebP; its intrinsic detail remains limited by the publicly delivered source.
- Public post sources, not edited packaging or synthesized scene content, determine image details. The original 19 published-post links and metadata stay unchanged. The user can supply high-resolution original exports later if wanting a sharper source frame.
- Source images were optimized locally to WebP via FFmpeg (no external paid service). Seven new stored assets total approximately **301 KB**. All image/backing layers reference project-hosted copies to avoid expiring signed social-media CDN URLs.
- Older unused image files remain in version history and the asset directory for rollback but are not referenced as thumbnails or thumbnail backdrops by the v4.9.8 page.

## Implementation and QA
- Replaced six special curated/flagship artworks (Bonakid, Gogi, Urban Home, Lab On Hair, Colgate, UniLove) plus the Little & Grown photo, including HTML `src`, accessible alt text, intrinsic dimensions, CSS blurred backdrop URLs, and inline image variables.
- Preserved all 12 source-backed v4.9.2 story cover images. Static manifest audit: **7 new `assets/published` + 12 existing `assets/storycovers` = 19 source-backed cards.** No references to any of the older eight composed-art asset filenames remain in active `index.html` or `styles.css`.
- Bonakid's native Facebook 9:16 poster initially caused its flagship grid to grow too tall. Corrected its art panel to **430px desktop/tablet** and retained **265px mobile**, showing the full portrait image with an authentic-source blur behind it, never cropping.
- Responsive Chrome at 1366px desktop, 768px tablet, and 390px/320px mobile: **19/19 images decoded successfully**, no document horizontal overflow, no JavaScript runtime exceptions. Bonakid and both gallery-viewer types remained functional in tested flows.
- All five filters verified (Food/Travel 3; Baby/Kids 5; Mom Essentials 2; Personal Care 6; Home/Living 2), Show More still reveals 6→12→18, and all 19 Campaign details remain.
- Preserved v4.9.7 section-scoped sticky category controls, published links, image/video format badges and project count. No production changes, no extra cost.
- Browser screenshots examined at desktop and phone sizes; all visible thumbnails are extracted from the linked content.
- Stylesheet version `styles.css?v=4.9.8.2-staging`; original JavaScript remains unchanged from v4.9.7.

## Remaining release gates
- Owner visual acceptance on a physical phone and desktop. Little & Grown's Facebook-supplied image may appear softer than the previous asset due to source resolution.
- Real-device/assistive-technology acceptance, unrestricted playback by Facebook/TikTok and actual Formspree submission were not verified as part of this thumbnail pass.
- No production promotion authorized. Upon approval, restore live indexing, update cache keys as appropriate, avoid publishing staging QA notes, preserve rollback history, and smoke-test live content/form behavior.
