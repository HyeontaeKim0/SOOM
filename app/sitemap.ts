import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/utils/siteUrl";

// 커뮤니티(게시판·인기글)는 로그인해야 볼 수 있으므로 sitemap에 넣지 않는다.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return [
    {
      url: `${base}/home`,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/meeting`,
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];
}
