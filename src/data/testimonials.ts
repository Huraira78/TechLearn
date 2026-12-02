import type { Testimonial } from "@/types";

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    name: "Aisha K.",
    school: "Computer Science, Year 2",
    quote:
      "Got ANC buds for less than a textbook. My library sessions are actually productive now.",
  },
  {
    name: "Marco R.",
    school: "Business, Year 3",
    quote: "I set an alarm for 8pm drops. The hoodie sold out in 4 minutes and I got one.",
  },
  {
    name: "Priya S.",
    school: "Medicine, Year 1",
    quote: "The ramen box carried me through finals. No regrets.",
  },
  {
    name: "Jordan T.",
    school: "Design, Year 4",
    quote: "Checkout took about 10 seconds. Smoother than most big stores.",
  },
] as const;
