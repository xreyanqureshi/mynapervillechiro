/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // SVG placeholders ship in /public/images. When you swap in real photos
    // (JPG/WebP/AVIF), next/image will optimize them automatically.
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      // Allow YouTube thumbnails for the success-stories video posters.
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
  // Baseline security hardening applied to every response.
  async headers() {
    // Content-Security-Policy in REPORT-ONLY mode: it logs violations to the
    // console but blocks nothing, so there's zero breakage risk. Watch the
    // production reports, then flip the header name to "Content-Security-Policy"
    // to enforce. Allowlist covers what the site actually loads: self-hosted
    // fonts + next/image (same-origin), the YouTube facade/iframe, the Google
    // Maps embed, and Vercel Analytics. ('unsafe-inline' is required by Next's
    // hydration + Tailwind's injected styles; in dev, HMR also uses eval/ws,
    // which will show as harmless report-only warnings.)
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://cdn.userway.org https://*.userway.org",
      "style-src 'self' 'unsafe-inline' https://*.userway.org",
      "img-src 'self' data: https://i.ytimg.com https://img.youtube.com https://*.userway.org",
      "font-src 'self' https://*.userway.org",
      "frame-src https://www.youtube-nocookie.com https://www.google.com https://*.userway.org",
      "connect-src 'self' https://*.vercel-insights.com https://*.userway.org",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join("; ");

    const securityHeaders = [
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
      { key: "X-DNS-Prefetch-Control", value: "on" },
      { key: "Content-Security-Policy-Report-Only", value: csp },
    ];
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
