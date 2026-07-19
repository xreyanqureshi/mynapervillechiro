import { SERVICES } from "./services";

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const NAV: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: SERVICES.map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
      description: s.short,
    })),
  },
  { label: "Conditions", href: "/conditions" },
  {
    label: "New Patients",
    href: "/new-patients",
    children: [
      {
        label: "First Visit & Insurance",
        href: "/new-patients",
        description: "What to expect, pricing & payment",
      },
      { label: "FAQ", href: "/faq", description: "Answers to common questions" },
    ],
  },
  { label: "Reviews", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** Secondary links surfaced in the footer (not the primary nav). */
export const RESOURCES_NAV = [
  { label: "New Patients", href: "/new-patients" },
  { label: "FAQ", href: "/faq" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
];

export const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Good Faith Estimate", href: "/good-faith-estimate" },
  { label: "Accessibility Statement", href: "/accessibility" },
];
