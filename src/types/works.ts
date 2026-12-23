export type WorkBlockType =
  | "figma"
  | "instagram_reel"
  | "media"
  | "metrics"
  | "quote"
  | "link";

export interface WorkMetricItem {
  label: string;
  value: string;
}

export interface WorkBlock {
  id: string;
  type: WorkBlockType;
  title?: string;
  url?: string;
  caption?: string;
  mediaType?: "image" | "video";
  metrics?: WorkMetricItem[];
  quoteText?: string;
  quoteAuthor?: string;
}

export type WorkCategory =
  | "Motion & Video"
  | "Web & UI/UX"
  | "Branding & Social"
  | "Marketing Collaterals";

export type GridSpan = 4 | 6 | 8 | 12;

export interface ClientWork {
  id: string;
  clientName: string;
  title: string;
  category: WorkCategory;
  services: string[];
  summary: string;
  websiteUrl?: string;
  linkedinUrl?: string;
  coverImage?: string;
  gridSpan: GridSpan;
  sortOrder: number;
  showOnHome: boolean;
  isPublished: boolean;
  blocks: WorkBlock[];
}
