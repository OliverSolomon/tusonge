import type { MetadataRoute } from "next";

const base = "https://tusonge.co.ke";

const routes = [
  "",
  "/challenge",
  "/solution",
  "/technical-specs",
  "/impact",
  "/support",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${base}${route}` }));
}
