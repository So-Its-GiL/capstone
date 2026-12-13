import type { MetadataRoute } from "next";

import { CATEGORIES } from "@/data/models";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/history/",
    ...CATEGORIES.map((c) => `/models/${c.slug}/`),
    "/exhibit/",
    "/quiz/",
    "/feedback/",
    "/team/",
  ];
  return paths.map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
