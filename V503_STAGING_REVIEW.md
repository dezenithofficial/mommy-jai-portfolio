# Mommy Jai Portfolio — V5.0.3 Balanced Initial Portfolio Display

**Status:** Implemented and browser-validated on staging. Owner review pending. **Production unchanged.**
**Preview:** https://staging-v503.mommy-jai-portfolio.pages.dev/#brands
**Base:** `staging-v502`.
**Branch:** `staging-v503`.
**Date:** December 10, 2026 (Asia/Manila).

## Owner request
The combined gallery initially displayed six additional projects total. With two experience-led projects first, only four product projects appeared, leaving the second row incomplete on the three-column desktop grid. Show six product projects initially so the product section forms **two complete rows of three** while retaining both UGC/experience stories and all category filters.

## Implementation
- Initial `All Categories` gallery limit is **8**: first two experience projects (Gogi Marami Korean BBQ, White-Clover Dental Clinic), followed by the first six product/brand projects (Little & Grown, Urban Home, Lab On Hair, M2 Veggie Drink, Colgate, UniLove).
- Progressive Show More remains in increments of six, now **8 → 14 → 18** rather than 6 → 12 → 18 for All Categories. The control labels use accurate remaining counts (six, then four).
- Individual category selections preserve the established six-per-batch behavior; **Health & Personal Care** initially shows six of eight and expands to eight. Switching back to All Categories restores eight.
- No changes to the existing desktop three-column product layout, experience two-column layout, mobile stacking, content order, sticky category controls, typography, media thumbnails, original source links, viewer logic, Campaign details, CTA layout, contact form, or business classifications.
- Two small script changes plus a separate default-count declaration in `script.js`: `portfolioAllInitialVisible = 8`; initial value and reset-to-All use it. The existing `portfolioBatchSize = 6` remains.
- `index.html` updated only to reference `script.js?v=2.2.3-staging` for cache busting. CSS and all images unchanged. Zero added dependencies/costs.

## QA
- **Cloudflare Pages:** Version 5.0.3 staging deployed, HTTP 200 with new script reference. Staging remains `noindex,nofollow`; production `main` unchanged.
- **Responsive headless Chrome:** tested 1366×768 desktop, 768×1024 tablet, 390×844 mobile, 320×760 narrow mobile, and 390px reduced-motion profile.
- **Default state:** 8 of 18 additional projects; 2 experiences + 6 products; both subgroup headings present; footer Show More says "Show 6 more projects". On a settled desktop layout, three product cards align on the first row and three on the second.
- **Show More:** 8 → 14 → 18; final control hides.
- **Filters:** Health & Personal Care 6 → 8, Food/Travel/Experiences 1, and switching back to All restores 8.
- **Assets:** all 19 published-source thumbnails decoded successfully on tested desktop and mobile profiles.
- **Accessibility and layout:** sticky filter remains active, no horizontal document overflow and no JavaScript runtime exceptions; mobile retains the existing single-column cards and horizontal filter navigation.
- **Source integrity:** all 19 project records are byte-for-byte equivalent in their extracted names, thumbnails, original post links, category values, content tracks, disclosure counts and CTA counts. The only HTML difference from V5.0.2 is the script cache version. The only JavaScript changes are the planned default initial limit declaration and the two reset points.
- Captured and visually inspected Chrome-rendered screenshots for desktop and mobile.

## Limitations
- Physical-device and assistive-technology testing beyond Chrome emulation still require owner review.
- Existing third-party media playback limitations and actual Formspree delivery were not retested in this incremental gallery-count change.
- Production deployment remains unauthorized. Before an approved production release, restore indexing and appropriate production asset versions, preserve a rollback commit and verify live media, filters, forms and navigation.
