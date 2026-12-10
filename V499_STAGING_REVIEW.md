# Mommy Jai Portfolio v4.9.9 — Experience & Product Content Segmentation

**Status:** Implemented and browser-validated on staging; awaiting owner visual approval. **Production unchanged at v4.7.**
**Preview:** https://staging-v499.mommy-jai-portfolio.pages.dev/#brands
**Branch:** `staging-v499`, based on `staging-v498`.
**Date:** December 10, 2026 (Asia/Manila).

## Objective and classification standard
Present two clearly separated, commercially useful types of creator content without conflating **content genre** (UGC-style stories, product demonstrations), **distribution** (creator-published vs brand-owned/licensed UGC), or **commercial arrangement** (paid sponsorship, hosted experience, product exchange, affiliate, gifted PR). Do not imply paid sponsorship or brand usage rights without project-level evidence.

### 01. UGC & Experience-Led Content — 2 projects
- **Gogi Marami Korean BBQ:** On-location Facebook dining Reel and photo story. Established arrangement is a **hosted product-exchange visit**, not a verified paid sponsorship.
- **White-Clover Dental Clinic:** Creator-published braces/dental-care experience; compensation or brand licensing terms are **not established** by its existing project record.

Site heading: **Experiences & service stories.** Supporting copy focuses on on-location dining and firsthand service-led creator stories, without unsupported contractual claims.

### 02. Product & Brand Collaborations — 16 additional projects
- Little & Grown, Urban Home, Lab On Hair, M2 Veggie Drink, Colgate, UniLove, Nestlé Cerelac, Creamsilk, Momotaro, LactaGlow, Punaas, Red Seal, Chef Aybs, Linis Kubo, Lite Balance, Daily Plus.
- Includes documented product exchanges and gifted-PR examples. The **Bonakid Pre-School 3+ paid sponsorship remains the separate flagship spotlight above these two subsections**; the product-section supporting text explicitly references it.
- **Affiliate status is not assigned to any individual project without confirmed evidence**. Published product features are not automatically paid ads, affiliates or brand-owned UGC.

## Implementation
- Reorganized the same 18 additional portfolio cards inside the same original `#portfolio-unified-gallery` grid. Added two full-width semantic `h4` subsections with short context paragraphs and explicit `data-portfolio-track=experiences|products` assignment to each card.
- The sticky category filter above the gallery remains universal. Its original five categories still work across both subsections.
- Existing JS logic for filter and progressive reveal now hides a subsection heading automatically whenever that track has no visible projects; it retains original `aria-pressed`, live project count and 6→12→18 Show More behavior.
- Experiences occupy a balanced **two-column** desktop row; products remain a **three-column** desktop grid. Tablet adapts to two columns; narrow mobile uses one column. The final implementation resolves inherited `.work-grid.work-gallery` CSS specificity by applying the explicit six-column parent grid rule with controlled card spans.
- Original source assets, video/image labels, category tags, 19 View project CTAs, 19 Campaign details disclosures, linked original posts, modal controllers, contact form and site identity preserved. No new image assets, dependencies or added costs.
- CSS reference `styles.css?v=4.9.9.2-staging`; JS reference `script.js?v=2.1.9-staging`. Both remain staging-only and homepage remains `noindex,nofollow`.

## Verification
- **Source integrity:** Compared v4.9.8 to v4.9.9 across all 19 project records: no changes to source URLs, published thumbnail paths, categories, media formats, or project details. Only section order/track metadata and associated layout/filter presentation changed.
- **Responsive headless Chrome:** Tested 1366×768 desktop, 768×1024 tablet, 390×844 and 320×760 mobile, plus reduced-motion simulation at 390px.
- **Default state:** 18 additional projects, 2 experience and 16 product. Six initially displayed: Gogi Marami, White-Clover, Little & Grown, Urban Home, Lab On Hair, M2 Veggie Drink.
- **Category tests:** All Categories 6/18, Food/Travel/Experiences 3, Baby/Kids 5, Mom Essentials 2, Personal Care 6 and Home/Living 2. The headings dynamically show/hide as expected: experience header remains for Food and Personal Care; hidden for Baby, Mom and Home filters; product header remains.
- **Progressive disclosure:** 6→12→18 and 19/19 images decoded. Existing sticky filter positioning retained; project count text correct.
- **Layout correction:** Visually inspected Chrome-rendered desktop and mobile screenshots after applying a six-column specificity fix. The two experience cards share the available desktop row; product cards remain compact and responsive. No document-wide horizontal overflow or browser JavaScript runtime errors.
- **Production:** `main` branch remains unchanged.

## Release constraints
- Owner acceptance, physical-device testing and assistive-technology QA still outstanding.
- Third-party embedded playback depends on the social providers; actual Formspree delivery was not retested in this layout-only change.
- Existing viewer Previous/Next sequencing remains governed by its previously implemented campaign/story collections, **not by the new track headings**. No risky cross-modal navigation changes were introduced.
- No deployment to `main` authorized. On approval, complete normal indexed production release preparation and smoke testing with rollback retained.
