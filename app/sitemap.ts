import type { MetadataRoute } from "next";

const siteUrl = "https://www.dranataliamondini.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/privacidade", "/cookies", "/termos"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "yearly",
    priority: route === "" ? 1 : 0.3,
  }));
}
