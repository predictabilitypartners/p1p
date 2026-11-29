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
  governingState: '[State]', // TODO: state where the LLC is registered (used in Terms)

  // Booking (Cal.com inline embed)
  cal: {
    link: 'predictabilitypartners/strategy-call', // TODO: must match your Cal.com event URL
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
    caption: 'The model in action. Demo data.',
  },

  // Founder
  founder: {
    name: 'Sebastian Mancuso',
    title: 'Founder, Predictability Partners',
    headshot: '', // e.g. '/media/headshot.jpg'. Placeholder shows while empty.
    bio: [
      '[Placeholder: two or three sentences on your background. Where you have worked, what you have built, and the kind of results you have been accountable for.]',
      '[Placeholder: one sentence on why you started Predictability Partners.]',
    ],
  },

  // Navigation toggles
  showBlog: true,
};
