import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://moagiconsulting.co.za";

  const routes = [
    "",
    "/about",
    "/services",
    "/services/strategy",
    "/services/digital-transformation",
    "/services/change-management",
    "/services/risk-compliance",
    "/services/operations",
    "/services/sustainability",
    "/team",
    "/contact",
    "/insights",
    "/case-studies",
    "/careers",
    "/privacy",
    "/terms",
    "/cookies",
    "/accessibility",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/about" || route === "/services" || route === "/contact" ? 0.8 : 0.6,
  }));
}