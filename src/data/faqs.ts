import type { Faq } from "@/types";

export const FAQS: readonly Faq[] = [
  {
    question: "When do drops happen?",
    answer:
      "A new drop opens every night at 8pm local time. Join the waitlist and we'll ping you 10 minutes before.",
  },
  {
    question: "Who gets the student price?",
    answer:
      "Every CampusDrop shopper. This demo store applies the student price automatically, with no verification needed.",
  },
  {
    question: "Is checkout real?",
    answer:
      "This is a demo store. Checkout runs in Stripe TEST mode, or in a labelled demo mode, so no real money moves.",
  },
  {
    question: "What happens when stock runs out?",
    answer: "Drop items are limited runs. Once they're gone, they're gone until the next drop.",
  },
  {
    question: "Can I return items?",
    answer: "In a real launch you'd get 30 days of free returns. In this demo, nothing ships.",
  },
] as const;
