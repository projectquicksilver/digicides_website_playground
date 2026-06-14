import type { CaseFileRegion } from "./case-file-types";

export const autoFileImage = "/auto-case/auto-file.png";

export const autoRegions: CaseFileRegion[] = [
  {
    id: "workshop-activation",
    label: "Workshop Activation",
    rect: { x: 2.5, y: 13, width: 22, height: 26.5 },
    images: ["/auto-case/workshop-activation.jpeg"],
  },
  {
    id: "mechanic-engagement",
    label: "Mechanic Engagement",
    rect: { x: 2.5, y: 40, width: 22, height: 26 },
    images: ["/auto-case/mechanic-engagement.jpeg"],
  },
  {
    id: "campaign-visibility",
    label: "Campaign Visibility",
    rect: { x: 2.5, y: 66.5, width: 22, height: 32 },
    images: ["/auto-case/campaign-visibility.jpeg"],
  },
  {
    id: "reach-by-region",
    label: "Reach by Region",
    rect: { x: 26, y: 27.5, width: 33, height: 37 },
    images: ["/auto-case/reach-by-region.jpeg"],
  },
  {
    id: "campaign-creatives",
    label: "Campaign Creatives",
    rect: { x: 26, y: 65.5, width: 21, height: 33 },
    images: ["/auto-case/campaign-creative-1.jpeg", "/auto-case/campaign-creative-2.jpeg"],
  },
  {
    id: "app-dashboard-screen",
    label: "App / Dashboard Screen",
    rect: { x: 48.5, y: 65.5, width: 25, height: 33 },
    images: ["/auto-case/app-dashboard-screen.jpeg"],
  },
  {
    id: "engagement-over-time",
    label: "Engagement Over Time",
    rect: { x: 59, y: 27.5, width: 35, height: 37 },
    images: ["/auto-case/engagement-over-time.jpeg"],
  },
  {
    id: "field-activation",
    label: "Field Activation",
    rect: { x: 74, y: 65.5, width: 24, height: 33 },
    images: ["/auto-case/field-activation.jpeg"],
  },
];
