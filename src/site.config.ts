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
  linkedin: 'https://www.linkedin.com/in/2sebastianmancuso', // personal profile: the 'speak with me' line under Book a Call
  linkedinCompany: 'https://www.linkedin.com/company/predictability-partners/', // company page: footer icon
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
    aspect: '980 / 650', // width / height of the video, so nothing is cropped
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

  // Results section: client testimonial (quote beside a click-to-play video)
  testimonial: {
    quote:
      'I hired Sebastian to completely revolutionize the way we look at strategy. When it comes to solving complex problems that require systems, he’s been our guy. He’s changed our company.',
    name: 'Ross McDaniel',
    title: 'Founder and CEO, Fencepost',
    video: {
      mode: 'player' as const,
      src: '/media/testimonial-ross.mp4',
      poster: '/media/testimonial-ross-poster.jpg',
      aspect: '9 / 16',
    },
  },

  // Results section: client-provided revenue graph (16:9 image). Placeholder while empty.
  resultsChart: '', // e.g. '/media/case-study-revenue.png'

  // Navigation toggles
  showBlog: true,
};
