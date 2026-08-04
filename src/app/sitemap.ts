import type { MetadataRoute } from "next";

const siteUrl = "https://drjonatasgiacomini.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/politica-de-privacidade",
    "/politica-de-cookies",
    "/termos-de-uso",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "yearly",
    priority: route === "" ? 1 : 0.3,
  }));
}
