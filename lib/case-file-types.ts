export interface CaseFileRegion {
  id: string;
  label: string;
  /** Position of the hotspot as a percentage of the file image's box */
  rect: { x: number; y: number; width: number; height: number };
  /** Image(s) shown in the popup when this region is clicked */
  images: string[];
}
