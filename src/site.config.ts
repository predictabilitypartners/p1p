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
  email: 'inquiries@predictabilitypartners.com',
  linkedin: '', // TODO: your LinkedIn profile URL. The footer icon does nothing until this is set.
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
    mode: 'player' as 'loop' | 'player' | 'embed',
    src: '/media/intro.mp4',
    poster: '/media/intro-poster.jpg', // frame shown before play
    aspect: '990 / 722', // width / height of the video, so nothing is cropped
    caption: '', // optional line under the video
  },

  // Results section: client-provided revenue graph (16:9 image). Placeholder while empty.
  resultsChart: '', // e.g. '/media/case-study-revenue.png'

  // Navigation toggles
  showBlog: true,
};
