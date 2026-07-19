export type Testimonial = {
  name: string;
  location?: string;
  quote: string;
  /** Optional short result label, e.g. "Low back pain". */
  result?: string;
  rating?: number;
  /** Where the review came from, e.g. "Google". Shows a small verified tag. */
  source?: "Google" | "Facebook";
  /** ISO date (YYYY-MM-DD) — used in review schema. */
  date?: string;
};

/**
 * Real Google reviews from Dr. Tushar's practice (mynapervillechiro.com).
 * Lightly trimmed for length; wording is the patients' own.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "David De La Cerda",
    result: "Neck & arm pain",
    rating: 5,
    source: "Google",
    quote:
      "Dr. T is the BEST! I had pain by my neck/back area that radiated down my right arm, and Dr. T got rid of my pain after a few visits. He listens to his patients, he's very personable, has a wealth of knowledge and is compassionate to your needs. I highly recommend Dr. T — he's a big blessing!",
  },
  {
    name: "Marco Patino",
    result: "Sciatica",
    rating: 5,
    source: "Google",
    quote:
      "As a paramedic I struggled with sciatic nerve pain for over 8 months. I couldn't lay down to sleep because of the pins and needles in my legs and feet. I met Dr. T through my cousin and it has been the best experience — my back pain went from an 8/10 to a 3/10 within one session. I cannot thank Dr. T enough!",
  },
  {
    name: "Kelly C.",
    result: "Holistic healing",
    rating: 5,
    source: "Google",
    quote:
      "Five stars do not do justice to the care I receive here. I thought chiropractic was just quick adjustments — this completely changed my view of how true healing works. Every session combines precise adjustments with targeted physical therapy and dry needling. I leave every appointment feeling lighter, both mentally and physically.",
  },
  {
    name: "Erika Sandrok",
    result: "Back injury & mobility",
    rating: 5,
    source: "Google",
    quote:
      "Dr. T has given me the best experience as a chiropractor, especially with the rehab services he offers. After a back injury in my early adult years left me with residual pain, he really helped to holistically turn things around — my pain, strength and mobility. He's a great caregiver and very intentional with his treatment plans.",
  },
  {
    name: "Christopher Gorski",
    result: "Plantar fasciitis",
    rating: 5,
    source: "Google",
    quote:
      "Can't recommend Dr. Tushar enough! I came in with severe plantar fasciitis that was affecting my daily routine. After just a few sessions I've noticed a massive improvement in mobility and a significant drop in pain. Dr. T is no five-minute adjustment chiropractor — his sessions run 30 to 45 minutes every time. Truly a lifesaver!",
  },
  {
    name: "Bill Niemeyer",
    result: "Plantar fasciitis",
    rating: 5,
    source: "Google",
    quote:
      "Dr. T is a great find for me and my family. He gets to the core of the problem and uses all treatments available to help symptoms. He focused on my plantar fasciitis while taking a whole-body approach as well. I like that he doesn't just crack your back, charge you and send you on your way. Thank you Dr. T!",
  },
  {
    name: "Rawan Abbasi",
    result: "Back pain & tension",
    rating: 5,
    source: "Google",
    quote:
      "Dr. T is incredibly knowledgeable and personable. I've already noticed a significant decrease in my back pain and tension. Combining physical therapy with his thorough adjustments has been a game-changer. I've seen two other chiropractors before, but none provided this level of detail — he truly takes the time to understand your body.",
  },
  {
    name: "Kathryn Lee",
    result: "Maintenance & mobility",
    rating: 5,
    source: "Google",
    quote:
      "I've been going to Dr. T for many years. My job is extremely physical, so he's part of my maintenance routine. Dr. T has a wealth of knowledge and is very personable. I've brought family members and friends to him when they needed adjusting and they see him now, too. Highly recommend!",
  },
];

export type VideoTestimonial = {
  /** YouTube video ID. */
  youtubeId: string;
  name: string;
  result: string;
};

/** Real patient video testimonials from his Success Stories page. */
export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  { youtubeId: "92jNq4uPSSg", name: "Nate", result: "Patient success story" },
  { youtubeId: "lHKqxY2l7Ck", name: "Chris", result: "Patient success story" },
  { youtubeId: "HmPKUwWV-EI", name: "Xavier", result: "Patient success story" },
  { youtubeId: "q5YAvCJYQXc", name: "Danielle", result: "Patient success story" },
  { youtubeId: "yT3OYyLgOOg", name: "Anna", result: "Patient success story" },
  { youtubeId: "CuFiyrhyjrY", name: "Jessica", result: "Patient success story" },
  { youtubeId: "7rHGHJC-zas", name: "Maria", result: "Patient success story" },
  { youtubeId: "lBTpW97gdEM", name: "Kellie", result: "Patient success story" },
  { youtubeId: "uY9daDhnhVU", name: "Hannah", result: "Patient success story" },
  { youtubeId: "F9UCTcVZ-Ds", name: "Todd", result: "Patient success story" },
  { youtubeId: "wXe2voJLZps", name: "Savannah", result: "Patient success story" },
  { youtubeId: "XLYTjW-3dLk", name: "Garret", result: "Patient success story" },
];
