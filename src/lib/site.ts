/**
 * Single source of truth for business info (NAP), hours, links, and SEO.
 * Update values here and they propagate across the site + JSON-LD schema.
 */

export const SITE = {
  name: "Foundation Chiropractic and Wellness",
  shortName: "Foundation Chiropractic",
  tagline: "Slower, Smarter, Stronger",
  description:
    "One-on-one chiropractic and rehab in Naperville, IL. We blend adjustments with rehabilitation to fix the root cause — the opposite of high-volume, crack-and-go care.",
  // Production URL — update before deploying.
  url: "https://mynapervillechiro.com",
  ogImage: "/images/og.png",

  doctor: {
    name: "Dr. Tushar Rawalji",
    shortName: "Dr. Tushar",
    nickname: "Dr. T",
    credentials: "DC",
    title: "Chiropractic Physician",
    education: "National University of Health Sciences — Lombard, IL (2005)",
    yearsExperience: 20,
    bio: "Dr. Tushar Rawalji — “Dr. T” to his patients — graduated from the National University of Health Sciences in Lombard, IL in 2005. He has served the Chicagoland area (with two years in Dallas, TX) for 20 years and counting, helping children, adults, and athletes become pain-free and strong.",
  },

  booking: {
    url: "https://mynapervillechiro.janeapp.com/",
    // His brand CTA voice.
    label: "Work With Me",
  },

  // Site-wide dismissible announcement bar. Set `show: false` to hide it.
  announcement: {
    show: true,
    text: "Now welcoming new patients in Naperville — one-on-one care, no waitlist.",
    linkLabel: "Book today",
  },

  media: {
    // TODO: replace with the real "how chiropractic works" explainer video ID.
    // (Currently a real patient video as a stand-in so the section renders.)
    explainerVideoId: "92jNq4uPSSg",
    explainerTitle: "How chiropractic + rehab gets you moving again",
  },

  contact: {
    phone: "(630) 216-4944",
    phoneHref: "tel:+16302164944",
    email: "Napervillefcw@gmail.com",
    emailHref: "mailto:Napervillefcw@gmail.com",
    // Click-to-text: opens the visitor's Messages app addressed to the practice
    // with a friendly prefilled note. `?&body=` is the cross-platform form that
    // works on both iOS and Android.
    sms: "(630) 216-4944",
    smsHref: `sms:+16302164944?&body=${encodeURIComponent(
      "Hi! I'd like to book an appointment at Foundation Chiropractic and Wellness.",
    )}`,
  },

  address: {
    street: "1601 Bond St, Suite 107",
    city: "Naperville",
    state: "IL",
    zip: "60563",
    full: "1601 Bond St, Suite 107, Naperville, IL 60563",
    mapsQuery: "Foundation+Chiropractic+and+Wellness+1601+Bond+St+Suite+107+Naperville+IL+60563",
    // Geocoded from the street address (1601 Bond St, Naperville IL 60563).
    geo: { lat: 41.798543, lng: -88.202619 },
  },

  // Mon–Thu 9–6, Sat 8:30–1. Closed Fri + Sun.
  hours: [
    { day: "Monday", open: "09:00", close: "18:00", label: "9:00 AM – 6:00 PM" },
    { day: "Tuesday", open: "09:00", close: "18:00", label: "9:00 AM – 6:00 PM" },
    { day: "Wednesday", open: "09:00", close: "18:00", label: "9:00 AM – 6:00 PM" },
    { day: "Thursday", open: "09:00", close: "18:00", label: "9:00 AM – 6:00 PM" },
    { day: "Friday", open: null, close: null, label: "Closed" },
    { day: "Saturday", open: "08:30", close: "13:00", label: "8:30 AM – 1:00 PM" },
    { day: "Sunday", open: null, close: null, label: "Closed" },
  ],

  social: {
    facebook: "https://www.facebook.com/fcwnaperville",
    facebookHandle: "fcwnaperville",
    instagram: "https://www.instagram.com/mynapervillechiro",
    instagramHandle: "mynapervillechiro",
  },
} as const;

export type SiteConfig = typeof SITE;
