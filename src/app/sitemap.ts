import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/designs", "/experience", "/projects", "/skills", "/education", "/contact", "/more"];
  return pages.map((path) => ({
    url: `${portfolioConfig.seo.url}${path}`,
    changeFrequency: path ? "monthly" : "weekly",
    priority: path ? 0.7 : 1,
  }));
}
