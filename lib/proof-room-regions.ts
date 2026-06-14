export interface ProofRoomRegion {
  id: string;
  label: string;
  /** Position of the hotspot as a percentage of the proof room image's box */
  rect: { x: number; y: number; width: number; height: number };
  /** Route to navigate to when this case file is opened */
  href: string;
}

export const proofRoomImage = "/proof-room/proof-room.png";

export const proofRoomRegions: ProofRoomRegion[] = [
  {
    id: "fmcg",
    label: "FMCG",
    rect: { x: 1, y: 1, width: 30, height: 56 },
    href: "/fmcg",
  },
  {
    id: "auto",
    label: "Auto",
    rect: { x: 34, y: 1, width: 30, height: 53 },
    href: "/auto",
  },
  {
    id: "agri",
    label: "Agri",
    rect: { x: 67, y: 3, width: 32, height: 58 },
    href: "/agri",
  },
  {
    id: "building-materials",
    label: "Building Materials",
    rect: { x: 0, y: 60, width: 26, height: 40 },
    href: "/building-materials",
  },
  {
    id: "electricals",
    label: "Electricals",
    rect: { x: 26, y: 60, width: 26, height: 40 },
    href: "/electricals",
  },
  {
    id: "health",
    label: "Health",
    rect: { x: 52, y: 60, width: 26, height: 40 },
    href: "/health",
  },
  {
    id: "rural-services",
    label: "Rural Services",
    rect: { x: 78, y: 60, width: 22, height: 40 },
    href: "/rural-services",
  },
];
