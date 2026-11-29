# Launch checklist

Everything you need to supply, and exactly where it goes. None of these need design changes.
Most items are one value in `src/site.config.ts` or one file dropped in `public/media/`.

## Accounts and setup
- [ ] **GitHub repo** attached to the Claude session so the code can be pushed.
- [ ] **Cal.com event.** Rename it "Strategy Call", set URL slug `strategy-call`, duration 20 min. If you pick a different slug, update `cal.link` in `src/site.config.ts`.
- [ ] **Cloudflare Pages.** Connect the GitHub repo. Build command `npm run build`, output folder `dist`. Then add the custom domain `predictabilitypartners.com` (and `www`). Do not touch existing MX, SPF, DKIM or DMARC records.
- [ ] **Cloudflare Web Analytics.** Turn it on for the site in the Cloudflare dashboard (one toggle on a Pages project).

## Facts (src/site.config.ts)
- [ ] `email`: the public contact address (currently `hello@predictabilitypartners.com`).
- [ ] `linkedin`: your profile URL. The link stays hidden until this is filled.
- [ ] `governingState`: the state your LLC is registered in (used in Terms of Use).

## Media (drop in public/media/, then set the path in src/site.config.ts)
- [ ] **Product loop video.** MP4 (H.264), 16:9, 1920x1080, 15 to 45 seconds, no audio, under ~15 MB. Set `productVideo.src` to `/media/your-file.mp4`, keep `mode: 'loop'`.
- [ ] **Video poster frame** (optional). JPG of the first frame, 1920x1080. Set `productVideo.poster`.
- [ ] **Later: client session clip.** Host on Cloudflare Stream, Vimeo or YouTube and set `mode: 'embed'` with the embed URL, or upload an MP4 and set `mode: 'player'`. Update `caption`.
- [ ] **Headshot.** Portrait 4:5, at least 1200x1500. Displayed in black and white automatically. Set `founder.headshot`.

## Words
- [ ] **Founder bio** (`founder.bio` in `src/site.config.ts`). Two or three short paragraphs.
- [ ] **Case study** (`src/content/case-studies/series-a-growth.md`). Client name or "anonymized", confirmed numbers, the three body sections, and the client's quote. Remove the bracketed placeholders.
- [ ] **Case study chart.** PNG or SVG, 16:9, in `public/media/`. Set `chart:` in the case study file.
- [ ] **Home page testimonial** (Results section of `src/pages/index.astro`, search for "Placeholder testimonial").
- [ ] **Blog posts.** Add Markdown files to `src/content/blog/` and delete `sample-post.md`. To hide the blog until you have posts, set `showBlog: false`.
- [ ] **Copy review.** Read every page once. The new lines I wrote (marked in the review notes) are drafts.

## Legal
- [ ] Have a lawyer review `src/pages/privacy.astro`, `terms.astro` and `disclaimer.astro`, then remove the "[Draft...]" notes.

## Final check before pointing the domain
- [ ] No text in [square brackets] remains anywhere on the site.
- [ ] Booking a test call from the live site works end to end.
