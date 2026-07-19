export type FaqItem = {
  q: string;
  a: string;
  /** Group used on the FAQ page. */
  category: "Getting Started" | "Your Visits" | "Insurance & Payment" | "About Care";
  /** Surface this one in the condensed home/section list. */
  featured?: boolean;
};

export const FAQS: FaqItem[] = [
  {
    category: "Getting Started",
    featured: true,
    q: "Do I need a referral to be seen?",
    a: "No. You can book directly with us — no doctor's referral required. Just pick a time online or give us a call and we'll get you in.",
  },
  {
    category: "Getting Started",
    featured: true,
    q: "What should I expect on my first visit?",
    a: "Your first visit is a real conversation, not a conveyor belt. We'll go through your history, screen how you move, and pinpoint what's actually driving your symptoms. From there we'll explain what we found and lay out a clear plan — and in most cases begin treatment the same day.",
  },
  {
    category: "Getting Started",
    q: "How long is a typical appointment?",
    a: "Plan for about 45–60 minutes on your first visit and 20–30 minutes for follow-ups. Because we see one patient at a time, you'll never feel rushed out the door.",
  },
  {
    category: "Getting Started",
    q: "What should I wear or bring?",
    a: "Wear comfortable clothing you can move in — athletic wear is perfect. Bring any relevant imaging or records if you have them, plus your ID and insurance/HSA card if you plan to use them.",
  },
  {
    category: "Your Visits",
    featured: true,
    q: "Does an adjustment hurt?",
    a: "For the vast majority of people, no. An adjustment is a quick, specific movement that most patients find relieving. If you're nervous or prefer a gentler approach, we offer low-force and instrument-assisted options — and we'll never do anything you're not comfortable with.",
  },
  {
    category: "Your Visits",
    featured: true,
    q: "How many visits will I need?",
    a: "It depends on what's going on and your goals — and we'll always be honest about it. Many people feel meaningful relief within the first few visits. Our aim is to get you better and give you the tools to stay that way, not to keep you coming back forever.",
  },
  {
    category: "Your Visits",
    q: "Is what you do safe?",
    a: "Yes. Chiropractic care is widely recognized as a safe, effective, non-invasive approach for many musculoskeletal issues. We screen thoroughly before treating and tailor everything to your body — and we'll refer out if we ever believe another provider is a better fit.",
  },
  {
    category: "About Care",
    featured: true,
    q: "What makes Foundation different from other chiropractors?",
    a: "Two things: time and method. You get one-on-one care with the doctor every visit — never double-booked or handed off to a tech — and we pair hands-on treatment with rehab so the results actually last. We're the opposite of high-volume, crack-and-go care.",
  },
  {
    category: "About Care",
    q: "Can you help with my specific condition?",
    a: "We treat a wide range of issues — back and neck pain, sciatica, headaches, sports injuries, and more. The honest answer for your situation comes from an assessment. If we're not the right fit, we'll tell you and point you in the right direction.",
  },
  {
    category: "Insurance & Payment",
    featured: true,
    q: "Do you take insurance?",
    a: "Yes — we're in-network with Blue Cross Blue Shield (BCBS) PPO and Aetna PPO plans, and we accept HSA and FSA cards. On a different plan? You're still welcome — we'll walk you through the cost and give you a clear Good Faith Estimate up front, so there are never any surprises. One exception: our office isn't enrolled as a Medicare provider, so we're unable to treat patients covered by Medicare — but we're happy to refer you to a Medicare-enrolled chiropractor nearby.",
  },
  {
    category: "Insurance & Payment",
    q: "Do you accept Medicare?",
    a: "At this time our office isn't enrolled as a Medicare provider, so under federal rules we're unable to schedule or treat patients covered by Medicare. If you have Medicare, we're glad to point you toward a Medicare-enrolled chiropractor in the area.",
  },
  {
    category: "Insurance & Payment",
    q: "Can I use my HSA or FSA?",
    a: "Yes. Chiropractic care is an eligible expense for most Health Savings Accounts (HSA) and Flexible Spending Accounts (FSA). Bring your card and you're set.",
  },
  {
    category: "Insurance & Payment",
    q: "Will I know the cost up front?",
    a: "Always. We believe in transparent pricing and will give you a clear Good Faith Estimate before you ever start care — no hidden fees, no pressure.",
  },
];

export const FAQ_CATEGORIES = [
  "Getting Started",
  "Your Visits",
  "Insurance & Payment",
  "About Care",
] as const;

export function featuredFaqs(): FaqItem[] {
  return FAQS.filter((f) => f.featured);
}
