/**
 * Everything you are likely to swap in lives here.
 * Change a value, push, and the site updates. No design edits needed.
 * See CHECKLIST.md for what each item expects.
 */
export const site = {
  name: 'Predictability Partners',
  legalName: 'Predictability Partners, LLC',
  url: 'https://predictabilitypartners.com',
  description:
    'Fractional CRO for $500K to $5M B2C businesses. Predictable, profitable growth from your own numbers.',

  // Contact
  email: 'hello@predictabilitypartners.com', // TODO: confirm the address you want public
  linkedin: '', // TODO: your LinkedIn profile URL. Hidden while empty.
  governingState: 'South Dakota', // used in Terms of Use

  // Booking (Cal.com inline embed)
  cal: {
    link: 'predictabilitypartners/sws', // cal.com/<this>
    theme: 'light' as 'light' | 'dark',
  },

  // Product video slot (home page)
  // mode 'loop'   = silent autoplay loop (launch: clicking around the software)
  // mode 'player' = click to play with sound (later: client strategy session)
  // mode 'embed'  = an iframe URL (YouTube, Vimeo, Cloudflare Stream)
  // Leave src empty to show the placeholder frame.
  productVideo: {
    mode: 'loop' as 'loop' | 'player' | 'embed',
    src: '', // e.g. '/media/product-loop.mp4'
    poster: '', // e.g. '/media/product-poster.jpg'
    caption: '', // optional line under the video
  },

  // Founder
  founder: {
    name: 'Sebastian Mancuso',
    title: 'Principal, Predictability Partners',
    headshot: '', // e.g. '/media/headshot.jpg'. Placeholder shows while empty.
    bio: [
      'I like strategy, systems, and solving problems. That’s taken me through management consulting, agencies (both owning one and working in-house), and ghostwriting copy, most of it from the same old laptop across 20 countries.',
      'I started Predictability Partners to help leaders get out of the “more” trap: slow down, simplify, find the right lever, and pull it to move the world.',
    ],
  },

  // Results section: client-provided revenue graph (16:9 image). Placeholder while empty.
  resultsChart: '', // e.g. '/media/case-study-revenue.png'

  // Navigation toggles
  showBlog: true,
};
