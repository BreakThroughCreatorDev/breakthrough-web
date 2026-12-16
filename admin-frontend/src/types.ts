export interface WorkImage {
  fileId: string;
  alt: string;
  url: string;
}

export interface Work {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  body: string;
  coverImage: WorkImage | null;
  gallery: WorkImage[];
  client: string;
  link: string;
  duration: string;
  year: number | null;
  services: string[];
  featured: boolean;
  largeTile: boolean;
  order: number;
  placeholderArt: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

// What the form sends to the API when creating or updating a project.
export interface WorkInput {
  title: string;
  slug: string;
  category: string;
  summary: string;
  body: string;
  coverImage: { fileId: string; alt: string } | null;
  gallery: { fileId: string; alt: string }[];
  client: string;
  link: string;
  duration: string;
  year: number | null;
  services: string[];
  featured: boolean;
  largeTile: boolean;
  order: number;
  placeholderArt: string;
  published: boolean;
}

export interface WorksMeta {
  categories: string[];
  placeholderArts: string[];
}
