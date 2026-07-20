import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `${SITE.name} is committed to making our website accessible to everyone, in line with WCAG 2.1 AA.`,
  alternates: { canonical: "/accessibility" },
  openGraph: openGraphFor("/accessibility"),
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      intro="We want to help everyone get the most out of this website."
      updated="July 2026"
    >
      <h2>Our commitment</h2>
      <p>
        {SITE.name} is committed to ensuring digital accessibility for people with disabilities. We
        are continually improving the user experience for everyone and applying the relevant
        accessibility standards.
      </p>

      <h2>Conformance status</h2>
      <p>
        We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA. These
        guidelines explain how to make web content more accessible for people with a wide array of
        disabilities. Our site is built with semantic HTML, keyboard-navigable controls, sufficient
        color contrast, descriptive alternative text, and support for reduced-motion preferences.
      </p>

      <h2>Measures we take</h2>
      <ul>
        <li>Designing with accessible color contrast and clear, scalable typography.</li>
        <li>Providing visible focus indicators and full keyboard navigation.</li>
        <li>Honoring the operating system&apos;s &ldquo;reduce motion&rdquo; setting.</li>
        <li>Using descriptive labels and alternative text for meaningful images.</li>
      </ul>

      <h2>Accessibility tools on this site</h2>
      <p>
        In addition to the standards above, an accessibility widget is available from a button in
        the corner of every page. It lets you adjust the experience to your needs — including larger
        text, higher contrast, a more readable font, highlighted links, a bigger cursor, and
        pausing animations — without leaving the site. Your choices are saved on your device and
        stay applied as you browse.
      </p>

      <h2>Feedback</h2>
      <p>
        We welcome your feedback on the accessibility of our website. If you encounter a barrier or
        need information in an alternative format, please contact us at{" "}
        <a href={SITE.contact.emailHref}>{SITE.contact.email}</a> or{" "}
        <a href={SITE.contact.phoneHref}>{SITE.contact.phone}</a>, or by mail at {SITE.address.full}.
        We aim to respond within a few business days.
      </p>
    </LegalPage>
  );
}
