import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy" },
  openGraph: openGraphFor("/privacy"),
  robots: { index: true, follow: false },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Your privacy is important to us."
      updated="July 2026"
    >
      <p>
        {`It is our company policy to respect your privacy regarding any information we may collect while operating our website.`}
      </p>
      <p>
        {`This Privacy Policy applies to our company (hereinafter, "us", "we"). We respect your privacy and are committed to protecting personally identifiable information you may provide us through the Website. We have adopted this privacy policy ("Privacy Policy") to explain what information may be collected on our Website, how we use this information, and under what circumstances we may disclose the information to third parties. This Privacy Policy applies only to information we collect through the Website and does not apply to our collection of information from other sources.`}
      </p>
      <p>
        {`This Privacy Policy, together with the Terms and conditions posted on our Website, set forth the general rules and policies governing your use of our Website. Depending on your activities when visiting our Website, you may be required to agree to additional terms and conditions.`}
      </p>

      <h2>Website Visitors</h2>
      <p>
        {`We may collect non-personally-identifying information of the sort that web browsers and servers typically make available, such as the browser type, language preference, referring site, and the date and time of each visitor request. Our purpose in collecting non-personally identifying information is to better understand how our visitors use its website. From time to time, we may release non-personally-identifying information in the aggregate, e.g., by publishing a report on trends in the usage of its website.`}
      </p>

      <h2>Gathering of Personally-Identifying Information</h2>
      <p>
        {`Certain visitors who choose to interact with our company in ways that require us to gather personally-identifying information. The amount and type of information that we gathers depends on the nature of the interaction.`}
      </p>

      <h2>Security</h2>
      <p>
        {`The security of your Personal Information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Information, we cannot guarantee its absolute security.`}
      </p>

      <h2>Links To External Sites</h2>
      <p>
        {`Our Service may contain links to external sites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy and terms and conditions of every site you visit.`}
      </p>
      <p>
        {`We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party sites, products, or services.`}
      </p>

      <h2>Aggregated Statistics</h2>
      <p>
        {`We may collect statistics about the behavior of visitors to its website. We may display this information publicly or provide it to others. However, this company does not disclose your personally-identifying information.`}
      </p>

      <h2>Cookies</h2>
      <p>
        {`To enrich and perfect your online experience, this site uses "Cookies", similar technologies and services provided by others to display personalized content, appropriate advertising and store your preferences on your computer.`}
      </p>
      <p>
        {`A cookie is a string of information that a website stores on a visitor's computer, and that the visitor's browser provides to the website each time the visitor returns. Our company uses cookies to help us identify and track visitors, their usage and their website access preferences. Our visitors who do not wish to have cookies placed on their computers should set their browsers to refuse cookies before using this site, with the drawback that certain features of our websites may not function properly without the aid of cookies.`}
      </p>
      <p>
        {`By continuing to navigate our website without changing your cookie settings, you hereby acknowledge and agree to our use of cookies.`}
      </p>

      <h2>Privacy Policy Changes</h2>
      <p>
        {`Although most changes are likely to be minor, we may change its Privacy Policy from time to time, and with sole discretion. We encourage visitors to frequently check this page for any changes to its Privacy Policy. Your continued use of this site after any change in this Privacy Policy will constitute your acceptance of such change.`}
      </p>

      <h2>Mobile SMS Privacy Policy</h2>
      <p>
        {`As a current or prospective customer you understand that you can text us STOP at any time to opt out of receiving SMS text messages from us. You can text us HELP at any time to receive help.`}
      </p>
      <p>{`You understand that the messaging frequency may vary. Messaging & data rates may apply.`}</p>
      <p>
        {`Your mobile information will not be shared with any third parties/affiliates for marketing/promotional purposes. All policies are followed as per CTIA guidelines 5.2.1. At any time if you want your information to be removed, you can contact us via our email address or regular mail.`}
      </p>

      <h2>Contact</h2>
      <p>
        {`Questions about this Privacy Policy? Reach us at `}
        <a href={SITE.contact.emailHref}>{SITE.contact.email}</a>
        {` or `}
        <a href={SITE.contact.phoneHref}>{SITE.contact.phone}</a>
        {`, or by mail at ${SITE.address.full}.`}
      </p>
    </LegalPage>
  );
}
