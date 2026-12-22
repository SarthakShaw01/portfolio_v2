import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";

const ROUTES = [
  "",
  "/about",
  "/skills",
  "/projects",
  "/projects/nexa",
  "/projects/whatsapp-automation",
  "/projects/portfolio-v2",
  "/projects/attendiq",
  "/experience",
  "/education",
  "/achievements",
  "/resume",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01");
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" || route.startsWith("/projects") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/projects") ? 0.9 : 0.8,
  }));
}
