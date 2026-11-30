import { MetadataRoute } from "next";
import { CATALOGUE_LIVRES } from "./data/books";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://echosai.ca";

  const bookEntries: MetadataRoute.Sitemap = CATALOGUE_LIVRES.map((book) => ({
    url: `${baseUrl}/livres/${book.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...bookEntries,
  ];
}