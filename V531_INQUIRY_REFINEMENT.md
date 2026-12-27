# v5.3.1 — Commercial inquiry refinement

Approved scope: simplify the public inquiry selector to UGC Content Production, Paid Creator Collaboration, and Other / Let's discuss. Remove explicit recurring, affiliate and hosted/exchange choices from the selector only; these commercial arrangements remain available privately. Introduce a disabled neutral placeholder and required selection; Other provides a flexible choice for uncertain prospects. Preserve legacy values UGC content production, Paid creator-published campaign, and Something else. Existing contextual CTA logic works without modification. No CSS, JavaScript, metrics, pricing, Creator Hub or outreach workbook changes.

Staging 1409a4047db0463344050cbd585c2267a39949ff: Chromium checks at 1366, 768, 390 and 320px, no overflow, control height 52–55px, 11 visible projects. Both service CTAs and draft preservation passed. Empty selection blocks submission; mock Formspree rejection/fallback and success/reset passed, including all three original payload values. No real inquiries submitted. No runtime errors. Physical Safari and actual delivery untested.

Rollback reference: 7e5c001ce2ea33f2dab8c1357283104bb1b3db4e. Restore index.html from that reference in a new commit; preserve later unrelated changes. Production SEO restored. Production verification follows.
