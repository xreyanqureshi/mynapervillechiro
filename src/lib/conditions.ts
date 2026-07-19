export type ConditionCategory =
  | "Spine & Back"
  | "Head & Neck"
  | "Extremities"
  | "Nerve & Radiating"
  | "Active & Athletic";

export type Condition = {
  slug: string;
  name: string;
  category: ConditionCategory;
  blurb: string;
};

export const CONDITION_CATEGORIES: ConditionCategory[] = [
  "Spine & Back",
  "Head & Neck",
  "Nerve & Radiating",
  "Extremities",
  "Active & Athletic",
];

export const CONDITIONS: Condition[] = [
  {
    slug: "low-back-pain",
    name: "Low Back Pain",
    category: "Spine & Back",
    blurb: "From acute strains to the chronic ache of too much sitting — we find the driver and build back resilience.",
  },
  {
    slug: "mid-back-pain",
    name: "Mid-Back & Postural Pain",
    category: "Spine & Back",
    blurb: "Between-the-shoulder-blade tension and the rounded-forward posture that comes with desk life.",
  },
  {
    slug: "disc-issues",
    name: "Disc Irritation & Bulges",
    category: "Spine & Back",
    blurb: "A measured, non-surgical approach to calming irritated discs and restoring confident movement.",
  },
  {
    slug: "neck-pain",
    name: "Neck Pain & Stiffness",
    category: "Head & Neck",
    blurb: "Tech neck, stiffness, and limited rotation — addressed at the joint and the muscle.",
  },
  {
    slug: "headaches",
    name: "Headaches & Migraines",
    category: "Head & Neck",
    blurb: "Tension and cervicogenic headaches that begin in the neck and base of the skull.",
  },
  {
    slug: "jaw-tmj",
    name: "Jaw & TMJ Tension",
    category: "Head & Neck",
    blurb: "Clenching, jaw tightness, and the headaches and neck tension that travel with them.",
  },
  {
    slug: "sciatica",
    name: "Sciatica",
    category: "Nerve & Radiating",
    blurb: "Radiating leg pain, numbness, or tingling traced back to the spine and hip.",
  },
  {
    slug: "nerve-pain",
    name: "Pinched Nerves",
    category: "Nerve & Radiating",
    blurb: "Burning, tingling, or weakness from compressed nerves in the neck or low back.",
  },
  {
    slug: "shoulder-pain",
    name: "Shoulder Pain",
    category: "Extremities",
    blurb: "Rotator cuff irritation, impingement, and the stiffness that limits overhead motion.",
  },
  {
    slug: "knee-pain",
    name: "Knee Pain",
    category: "Extremities",
    blurb: "Runner's knee, patellar tracking issues, and load-related pain — rehabbed, not just rested.",
  },
  {
    slug: "hip-pain",
    name: "Hip & Glute Pain",
    category: "Extremities",
    blurb: "Hip impingement, tightness, and glute weakness that quietly drives back and knee pain.",
  },
  {
    slug: "plantar-fasciitis",
    name: "Foot & Plantar Pain",
    category: "Extremities",
    blurb: "Plantar fasciitis and heel pain addressed from the foot up through the kinetic chain.",
  },
  {
    slug: "sports-injuries",
    name: "Sports Injuries",
    category: "Active & Athletic",
    blurb: "Sprains, strains, and overuse injuries — with a real plan to get you back to performance.",
  },
  {
    slug: "overuse-injuries",
    name: "Overuse & Repetitive Strain",
    category: "Active & Athletic",
    blurb: "Tendinopathy and repetitive-strain issues from training, work, or hobbies.",
  },
  {
    slug: "posture",
    name: "Posture & Mobility",
    category: "Active & Athletic",
    blurb: "Restoring the mobility and strength to move well — whether you lift, run, or chase kids around.",
  },
];

export function conditionsByCategory(category: ConditionCategory): Condition[] {
  return CONDITIONS.filter((c) => c.category === category);
}
