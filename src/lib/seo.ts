import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * Per-page Open Graph metadata.
 *
 * Next.js *replaces* (does not deep-merge) the `openGraph` object per route, so
 * each page must supply its own or it inherits the root layout's — which is why
 * interior pages otherwise share the homepage `og:url`. This helper sets the
 * correct per-page `url` and re-includes the shared image/type/siteName.
 * `og:title` / `og:description` are intentionally omitted so Next derives them
 * from each page's own `title` / `description`.
 */
export function openGraphFor(path: string): Metadata["openGraph"] {
  return {
    type: "website",
    locale: "en_US",
    url: path,
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  };
}
