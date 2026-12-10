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

  // Founder
  founder: {
    name: 'Sebastian Mancuso',
    title: 'Principal, Predictability Partners',
    headshot: '', // e.g. '/media/headshot.jpg'. Placeholder shows while empty.
    bio: [
      'I like strategy, systems, and solving problems. That’s taken me through management consulting, agencies, and ghostwriting copy, most of it from the same old laptop across 20+ countries.',
      'I started Predictability Partners to help leaders get out of the “more” trap: slow down, simplify, find the right lever, and pull it to move the world.',
    ],
  },

  // Results section: client-provided revenue graph (16:9 image). Placeholder while empty.
  resultsChart: '', // e.g. '/media/case-study-revenue.png'

  // Navigation toggles
  showBlog: true,
};
