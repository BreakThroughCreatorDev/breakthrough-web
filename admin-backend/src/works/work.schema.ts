// One project shown on the website's Works page. Stored in the "works" table
// (created by DatabaseService on startup).

export interface WorkImage {
  fileId: string; // id of a row in the "images" table
  alt: string;
}

// A row of the "works" table, as returned by `SELECT *`.
export interface WorkRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  body: string;
  cover_image: WorkImage | null;
  gallery: WorkImage[];
  client: string;
  link: string;
  duration: string;
  year: number | null;
  services: string[];
  featured: boolean;
  large_tile: boolean;
  sort_order: number;
  placeholder_art: string;
  published: boolean;
  created_at: Date;
  updated_at: Date;
}
