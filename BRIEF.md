# Predictability Partners website: project brief

Source of truth for decisions. Update as we go.

## Goal
A referred prospect understands what Predictability Partners does, who it is for, and why to trust it within one minute.

- Primary action: book a 20-minute strategy call (Cal.com, embedded).
- Update cadence: low. Occasional case studies, testimonials, blog posts.
- Devices: laptop first, fully mobile-ready (LinkedIn traffic).

## Positioning
- Fractional CRO for $500K to $5M B2C businesses.
- "I turn your data into a profit-per-customer scoreboard, then coach your team to win predictable, profitable growth."
- Brand words: Predictable, Profitable, Clear, Personal.
- Impression: certainty. Supporting: calm, precise, senior.
- Emotion: relief. "Finally, someone who will tell me what's actually happening with my money."

## Audience
Founders and C-suite of B2C businesses, $500K to $5M revenue, ages 30 to 50, most burned by agencies.
- External problem: not profitable, or don't know whether they are.
- Internal problem: afraid revenue drops and they get blamed.
- Philosophical: no one should carry the weight of growing a business alone.

## Sitemap
- Home
- Blog: index + posts
- Legal: Privacy Policy, Terms of Use, Disclaimer (short and essential; lawyer review recommended)
- No cookie banner: Cloudflare Web Analytics is cookieless.

Nav: Blog | Book a Call (button)
Footer: (c) 2026 Predictability Partners, LLC + legal links

## Home page flow
1. Hero: headline, subhead, Book a Call button
2. Product: me + software + client numbers moving. Built around one video slot.
   - Now: 84-second intro with Sebastian on camera over the demo dashboard, click to play with sound. 
   - Later: client strategy session clip. Swap without redesign.
3. Results: case study cards, outcome in the headline, link to full study
4. Process: P0 Proof, P1 Predictability, P2 Profitability, P3 Performance
5. Why Predictability Partners (4 points; headline + short paragraph, iterate)
6. CTA: Cal.com embed, with one line naming Sebastian and linking LinkedIn (About section removed: the video does that job)

## Placeholders at launch
- Case study #1: 2.6M to 8.2M revenue in 18 months, supported an $11M Series A. Details and graphs pending client confirmation.
- Testimonials: generic until finalized.
- Cal.com event: not created yet.

## Brand
- Logos: wordmark and PP submark, black and white (in /brand). No separate symbol.
- Color: monochrome (near-black, off-white, grays). Open to one accent later.
- Type: wordmark is a serif. Body/UI in Helvetica Neue (system font on Apple devices) with a close fallback elsewhere.
- References: Maison Margiela, Venice Venice. Cool and clear at the same time. Minimal. Avoid anything confusing.

## Tech
- Astro static site, content in Markdown (case studies, blog).
- GitHub repo -> Cloudflare Pages -> predictabilitypartners.com (DNS already on Cloudflare).
- Domain has live email: do not touch MX/SPF/DKIM/DMARC records.

## Working agreement
- Copy supplied by Sebastian; Claude QAs for clarity and simplicity.
- Build section by section, review each before moving on.

## Pricing (decided 2026-12-12)
- $2,500/month retainer plus 10% of net-new profitable revenue. One number, nothing to negotiate down.
- Open, to settle before the first contract:
  - Baseline: same month last year. Trend-adjusted (× pre-engagement growth rate) so fees only count growth beyond the client's existing trajectory?
  - Trigger for "profitable": MER Δ > 0 (current MER above breakeven MER) in that month?
