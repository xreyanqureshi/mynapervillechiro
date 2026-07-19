import { SITE } from "./site";
import { REVIEWS } from "./reviews";
import { TESTIMONIALS } from "./testimonials";

const DAY_MAP: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

/** schema.org openingHoursSpecification from SITE.hours (skips closed days). */
function openingHours() {
  return SITE.hours
    .filter((h) => h.open && h.close)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_MAP[h.day],
      opens: h.open,
      closes: h.close,
    }));
}

/**
 * LocalBusiness + MedicalBusiness graph for the practice.
 * Rendered once in the root layout so it applies site-wide.
 */
export function localBusinessJsonLd() {
  // Only include rating data once it reflects the real Google profile.
  const ratingFields = REVIEWS.verified
    ? {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: REVIEWS.rating,
          reviewCount: REVIEWS.count,
          bestRating: 5,
          worstRating: 1,
        },
        review: TESTIMONIALS.slice(0, 5).map((t) => ({
          "@type": "Review",
          author: { "@type": "Person", name: t.name },
          reviewRating: {
            "@type": "Rating",
            ratingValue: t.rating ?? 5,
            bestRating: 5,
          },
          reviewBody: t.quote,
          ...(t.date ? { datePublished: t.date } : {}),
        })),
      }
    : {};

  return {
    ...ratingFields,
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "Chiropractic", "LocalBusiness"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.contact.phone,
    email: SITE.contact.email,
    image: `${SITE.url}${SITE.ogImage}`,
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Credit Card, HSA, FSA",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.address.geo.lat,
      longitude: SITE.address.geo.lng,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${SITE.address.mapsQuery}`,
    openingHoursSpecification: openingHours(),
    sameAs: [SITE.social.facebook, SITE.social.instagram],
    founder: {
      "@type": "Person",
      name: SITE.doctor.name,
      jobTitle: SITE.doctor.title,
    },
    medicalSpecialty: "Chiropractic",
    areaServed: [
      { "@type": "City", name: "Naperville" },
      { "@type": "City", name: "Aurora" },
      { "@type": "City", name: "Lisle" },
      { "@type": "City", name: "Wheaton" },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    publisher: { "@id": `${SITE.url}/#business` },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function articleJsonLd(post: {
  title: string;
  description: string;
  slug: string;
  date: string;
  updated?: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `${SITE.url}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${SITE.url}/#business` },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };
}

export function serviceJsonLd(service: { name: string; intro: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.intro,
    url: `${SITE.url}/services/${service.slug}`,
    provider: { "@id": `${SITE.url}/#business` },
  };
}
