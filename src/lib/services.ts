import type { LucideIcon } from "lucide-react";
import { Activity, Target, Dumbbell, Hand } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  icon: LucideIcon;
  /** Hero / intro paragraph for the individual service page. */
  intro: string;
  /** "What it helps with" bullets. */
  helpsWith: string[];
  /** "What to expect" steps for this specific service. */
  whatToExpect: { title: string; body: string }[];
  /** Conditions this service commonly addresses (slugs from conditions.ts). */
  relatedConditions: string[];
  /** Optional real photo for the service page. Falls back to a placeholder. */
  image?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "chiropractic",
    name: "Chiropractic Adjustment",
    short: "Precise, gentle adjustments to restore movement.",
    tagline: "Restore motion where your body has gone stiff and guarded.",
    icon: Activity,
    image: "/images/dr-tushar-adjustment.jpg",
    intro:
      "A chiropractic adjustment is a precise, controlled input to a joint that has lost its normal motion. We don't chase loud cracks or blanket your whole spine — we find the segments that actually need help and restore movement there, then back it up with rehab so the change holds.",
    helpsWith: [
      "Neck and back stiffness that won't loosen up",
      "Headaches that start at the base of the skull",
      "Restricted, guarded joints after a flare-up",
      "That 'out of alignment' feeling after sitting all day",
    ],
    whatToExpect: [
      {
        title: "We assess first",
        body: "Movement screens and orthopedic tests tell us which joints are truly restricted — we adjust on evidence, not habit.",
      },
      {
        title: "A specific, comfortable adjustment",
        body: "Low-force and instrument-assisted options are available. You're never pressured into anything that doesn't feel right.",
      },
      {
        title: "We make it last",
        body: "Every adjustment is paired with a rehab cue or exercise so your body learns to hold the new range of motion.",
      },
    ],
    relatedConditions: ["low-back-pain", "neck-pain", "headaches", "sciatica"],
  },
  {
    slug: "dry-needling",
    name: "Dry Needling",
    short: "Release deep muscular tension at the source.",
    tagline: "Switch off the trigger points that keep your muscles locked.",
    icon: Target,
    intro:
      "Dry needling uses a thin, sterile filament needle to target trigger points — the tight, irritable knots deep in a muscle that radiate pain and limit movement. It reaches tension that hands and foam rollers simply can't, calming the muscle so it can actually relax and rebuild.",
    helpsWith: [
      "Stubborn muscle knots and trigger points",
      "Tension headaches and tight traps",
      "Overuse injuries in athletes and desk workers",
      "Muscles that re-tighten no matter how much you stretch",
    ],
    whatToExpect: [
      {
        title: "Targeted, not random",
        body: "We map the trigger points driving your symptoms and treat only what's relevant to your goals.",
      },
      {
        title: "A quick local twitch",
        body: "You may feel a brief cramp or twitch as the muscle releases — a normal, productive response that fades fast.",
      },
      {
        title: "Movement afterward",
        body: "We follow needling with mobility and activation work so the freshly released muscle relearns how to move well.",
      },
    ],
    relatedConditions: ["neck-pain", "headaches", "shoulder-pain", "sports-injuries"],
  },
  {
    slug: "rehabilitation",
    name: "Rehabilitation & Corrective Exercise",
    short: "Build the strength that keeps pain from returning.",
    tagline: "Treatment that doesn't end when you leave the table.",
    icon: Dumbbell,
    intro:
      "Rehab is the part most high-volume clinics skip — and it's the reason results last here. We build you a focused, progressive program that strengthens the weak links, retrains movement patterns, and gives your body the resilience to handle real life without flaring up again.",
    helpsWith: [
      "Recurring pain that keeps coming back",
      "Post-injury strength and confidence",
      "Poor posture and movement habits",
      "Returning to lifting, running, or sport safely",
    ],
    whatToExpect: [
      {
        title: "A program built for you",
        body: "No generic handouts. Your exercises target your specific deficits and fit the time you realistically have.",
      },
      {
        title: "Coached, then progressed",
        body: "We coach form in-office and level the difficulty up as you get stronger — so you're always challenged, never overwhelmed.",
      },
      {
        title: "Independence is the goal",
        body: "Success means you don't need us forever. We hand you the tools to stay strong on your own.",
      },
    ],
    relatedConditions: ["low-back-pain", "sciatica", "sports-injuries", "knee-pain"],
  },
  {
    slug: "myofascial-release",
    name: "Myofascial Release",
    short: "Free up restricted fascia and soft tissue.",
    tagline: "Loosen the connective tissue that's holding you back.",
    icon: Hand,
    intro:
      "Myofascial release is hands-on soft-tissue work that targets the fascia — the connective web that wraps every muscle. When fascia gets restricted and adhered, it limits motion and feeds pain. We work it methodically to restore glide, reduce tension, and prep the body for movement.",
    helpsWith: [
      "Tight, restricted soft tissue and adhesions",
      "Limited range of motion and 'stuck' joints",
      "Chronic tension in the neck, back, and hips",
      "Recovery between training sessions",
    ],
    whatToExpect: [
      {
        title: "Hands-on assessment",
        body: "We feel for the restricted layers and adhesions that are limiting how freely you move.",
      },
      {
        title: "Sustained, deliberate pressure",
        body: "Slow, specific techniques release tension layer by layer — comfortable, never a fight against the tissue.",
      },
      {
        title: "Integrated with your plan",
        body: "Soft-tissue work sets the stage for adjustments and rehab to do their job more effectively.",
      },
    ],
    relatedConditions: ["neck-pain", "shoulder-pain", "low-back-pain", "headaches"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
