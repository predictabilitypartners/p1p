# Launch checklist

Everything you need to supply, and exactly where it goes. None of these need design changes.
Most items are one value in `src/site.config.ts` or one file dropped in `public/media/`.

## Accounts and setup
- [x] GitHub repo: predictabilitypartners/p1p
- [x] Cloudflare Worker deploying from `main` (preview: p1p.sebastian-ac7.workers.dev)
- [x] Cal.com link: `predictabilitypartners/sws`
- [ ] **Custom domain.** Worker > Settings > Domains & Routes > Add > Custom domain: `predictabilitypartners.com` and `www.predictabilitypartners.com`. Do not touch existing MX, SPF, DKIM or DMARC records.
- [ ] **Cloudflare Web Analytics.** Turn it on in the Cloudflare dashboard.

## Facts (src/site.config.ts)
- [x] `email`: inquiries@predictabilitypartners.com.
- [ ] `linkedin`: your profile URL. The link stays hidden until this is filled.
- [x] `governingState`: South Dakota.

## Media (drop in public/media/, then set the path in src/site.config.ts)
- [ ] **Headshot.** Portrait 4:5, at least 1200x1500. Shown in black and white automatically. Set `founder.headshot`.
- [x] **Product video**: `public/media/intro.mp4`, click to play with sound. To replace it, drop in a new file and update `productVideo` in `src/site.config.ts` (`aspect` is width / height).

## Words
- [ ] **Home page revenue graph.** PNG or SVG, 16:9, in `public/media/`. Set `resultsChart` in `src/site.config.ts`.
- [ ] **Home page testimonial** (Results section of `src/pages/index.astro`, search for "Placeholder testimonial").
- [ ] **Blog posts.** See `BLOG.md`. `profit-per-customer.md` is a placeholder: replace its description and body with the real first post. To hide the blog until then, set `showBlog: false`.
- [ ] **LinkedIn banner.** Upload `public/brand/linkedin-banner.png` to your LinkedIn profile.
- [ ] **Copy review.** Read every page once. The new lines I wrote (marked in the review notes) are drafts.

## Legal
- [ ] Have a lawyer review `src/pages/privacy.astro`, `terms.astro` and `disclaimer.astro`.

## Final check before pointing the domain
- [ ] No text in [square brackets] remains anywhere on the site.
- [ ] Booking a test call from the live site works end to end.
- [ ] After the domain is live: add the site to Google Search Console and submit `https://predictabilitypartners.com/sitemap-index.xml`.
