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

## Pricing (decided 2026-12-12, baseline settled 2026-12-14)
- $3,500/month retainer plus 10% of net-new profitable revenue. One number, nothing to negotiate down.
- Pitch line: "$3,500 a month, plus 10% of profitable revenue above your own trajectory."

Structure
- Month 1: build the system. Retainer only, no rev-share.
- Month 2 on: retainer + 10% of net-new, only in months where MER Δ > 0.

Formulas
```
g        = (last 6 months revenue ÷ same 6 months a year earlier) − 1
Baseline = same month last year × (1 + g)
Net-new  = Actual − Baseline   (if negative, it's 0)
Fee      = $3,500 + 10% × Net-new
```

Rules
- g is measured before the engagement starts, agreed in P0, capped at ±20%, and locked for 12 months.
  - Cap, client line: "If your recent trend is extreme either way, we cap it at 20% so one unusual stretch doesn't set an unfair bar for either of us." (+20% protects me from a spike I can't beat; −20% protects them from paying for a natural rebound.)
- Sum the 6 months; don't average monthly growth rates.
- No carry-over: a month below baseline earns nothing and owes nothing.
- One-off months last year (stockout, viral spike) can be flagged by either side in P0 and adjusted by agreement.
- Year 2 on: g = 0. Baseline = same month last year (actuals already include my year-1 gains).

Why
- Same-month-last-year handles seasonality; the 6-month window smooths noise (BFCM, promos, Easter shifts).
- Max cost of the trend adjustment: 2% of prior-year revenue per year (10% × 20%). Flat clients cost nothing; declining clients pay more.
- Example: Feb '26 $70K, g = 20% → baseline $84K. Actual $85K → $100 rev-share, not $1,500.

## Founding client offer (decided 2026-12-25)
One spot, January 2027. Goal is proof (a named case study), not income.
- Month 1: I build the system. No fee.
- Next 90 days: no retainer. 10% of net-new revenue above baseline (same formula and g rules as Pricing), only in months with Δ > 0.
- After 90 days, lift: convert to standard terms ($3,500/mo + 10%). No lift: both walk; they keep the system.
- Lift but they don't convert: the 10% stops when they stop (accepted exposure; enforcing a tail isn't worth it).
- Non-negotiable, agreed at kickoff: if it works, they're a named case study.
- Referral fee: $3,500, paid when the client converts to standard terms.
- Pick the client for proof: big enough that lift is visible, willing to be named.
