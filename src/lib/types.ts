export type Disease = {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  description: string;
  symptoms: string[];
  causes: string[];
  prevention: string[];
  treatments: string[];
  imageId: string;
};

export type Scan = {
  id: string;
  diseaseId: string;
  date: string; // ISO 8601 format
  imageUrl: string;
  imageHint: string;
};
