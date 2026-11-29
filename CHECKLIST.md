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
- [ ] `email`: the public contact address (currently `hello@predictabilitypartners.com`).
- [ ] `linkedin`: your profile URL. The link stays hidden until this is filled.
- [x] `governingState`: South Dakota.

## Media (drop in public/media/, then set the path in src/site.config.ts)
- [ ] **Product loop video.** MP4 (H.264), 16:9, 1920x1080, 15 to 45 seconds, no audio, under ~15 MB. Set `productVideo.src` to `/media/your-file.mp4`, keep `mode: 'loop'`.
- [ ] **Video poster frame** (optional). JPG of the first frame, 1920x1080. Set `productVideo.poster`.
- [ ] **Later: client session clip.** Host on Cloudflare Stream, Vimeo or YouTube and set `mode: 'embed'` with the embed URL, or upload an MP4 and set `mode: 'player'`. Update `caption`.
- [ ] **Headshot.** Portrait 4:5, at least 1200x1500. Displayed in black and white automatically. Set `founder.headshot`.

## Words
- [x] **Bio** (`founder.bio` in `src/site.config.ts`).
- [ ] **Case study page, optional** (`src/content/case-studies/series-a-growth.md`). Not linked from the site right now. Client name or "anonymized", confirmed numbers, the three body sections, and the client's quote. Remove the bracketed placeholders.
- [ ] **Home page revenue graph.** PNG or SVG, 16:9, in `public/media/`. Set `resultsChart` in `src/site.config.ts`.
- [ ] **Case study page chart** (only if you relink the case study page). Set `chart:` in the case study file.
- [ ] **Home page testimonial** (Results section of `src/pages/index.astro`, search for "Placeholder testimonial").
- [ ] **Blog posts.** See `BLOG.md`. Delete `sample-post.md` once the first real post is up. To hide the blog until then, set `showBlog: false`.
- [ ] **LinkedIn banner.** Upload `public/brand/linkedin-banner.png` to your LinkedIn profile.
- [ ] **Copy review.** Read every page once. The new lines I wrote (marked in the review notes) are drafts.

## Legal
- [ ] Have a lawyer review `src/pages/privacy.astro`, `terms.astro` and `disclaimer.astro`.

## Final check before pointing the domain
- [ ] No text in [square brackets] remains anywhere on the site.
- [ ] Booking a test call from the live site works end to end.
- [ ] After the domain is live: add the site to Google Search Console and submit `https://predictabilitypartners.com/sitemap-index.xml`.
