export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  name: string;
  description: string;
  cta: string;
  accent: string;
  media: {
    mp4?: string;
    webm?: string;
    poster: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    id: "retailer-engagement",
    tag: "Case Study — Case File #027",
    title: "Retailer Engagement Campaign",
    name: "QR-Based Reward System for Rural Retailers",
    description:
      "A nationwide activation that turned 220K+ rural retailers into an always-on engagement network — driving 1.24M in tracked consumer interactions across 12 months.",
    cta: "View Project",
    accent: "#f2c14e",
    media: {
      mp4: "/videos/case-study-027.mp4",
      webm: "/videos/case-study-027.webm",
      poster: "/images/case-study-027-poster.jpg",
    },
  },
  {
    id: "checkout-redesign",
    tag: "Case Study — Case File #031",
    title: "Checkout Conversion Overhaul",
    name: "Single-Page Checkout for D2C Commerce",
    description:
      "Reworked a five-step checkout into a single adaptive flow, lifting completion rates and cutting drop-off across mobile traffic.",
    cta: "View Project",
    accent: "#7dd3fc",
    media: {
      poster: "/images/case-study-027-poster.jpg",
    },
  },
  {
    id: "loyalty-platform",
    tag: "Case Study — Case File #034",
    title: "Loyalty Platform Relaunch",
    name: "Unified Rewards Across 40 City Markets",
    description:
      "Consolidated four regional loyalty programs into a single platform with real-time tiering, redemption, and partner analytics.",
    cta: "View Project",
    accent: "#c4b5fd",
    media: {
      poster: "/images/case-study-027-poster.jpg",
    },
  },
];
