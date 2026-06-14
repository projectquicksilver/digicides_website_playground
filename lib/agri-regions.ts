import type { CaseFileRegion } from "./case-file-types";

export const agriFileImage = "/agri-case/agri-file.png";

export const agriRegions: CaseFileRegion[] = [
  {
    id: "retailer-participation",
    label: "Retailer Participation",
    rect: { x: 2, y: 8, width: 18, height: 26 },
    images: ["/agri-case/retailer-participation.jpeg"],
  },
  {
    id: "consumer-engagement",
    label: "Consumer Engagement",
    rect: { x: 2, y: 36, width: 18, height: 27 },
    images: ["/agri-case/consumer-engagement.jpeg"],
  },
  {
    id: "campaign-visibility",
    label: "Campaign Visibility",
    rect: { x: 2, y: 65, width: 18, height: 30 },
    images: ["/agri-case/campaign-visibility.jpeg"],
  },
  {
    id: "reach-by-region",
    label: "Reach by Region",
    rect: { x: 22, y: 21, width: 39, height: 44 },
    images: ["/agri-case/reach-by-region.jpeg"],
  },
  {
    id: "participation-growth",
    label: "Participation Growth",
    rect: { x: 63, y: 21, width: 35, height: 44 },
    images: ["/agri-case/participation-growth.jpeg"],
  },
  {
    id: "campaign-creatives",
    label: "Campaign Creatives",
    rect: { x: 22, y: 67, width: 24, height: 30 },
    images: ["/agri-case/campaign-creative-1.jpeg", "/agri-case/campaign-creative-2.jpeg"],
  },
  {
    id: "app-dashboard-screens",
    label: "App / Dashboard Screens",
    rect: { x: 48, y: 67, width: 27, height: 30 },
    images: [
      "/agri-case/app-screen-1.jpeg",
      "/agri-case/app-screen-2.jpeg",
      "/agri-case/app-screen-3.jpeg",
    ],
  },
  {
    id: "field-activation",
    label: "Field Activation",
    rect: { x: 77, y: 67, width: 21, height: 30 },
    images: ["/agri-case/field-activation.jpeg"],
  },
];
