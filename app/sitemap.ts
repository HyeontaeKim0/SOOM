import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/utils/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return [
    {
      url: `${base}/home`,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/board`,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${base}/meeting`,
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];
}
