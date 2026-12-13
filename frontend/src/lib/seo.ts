import type { Metadata } from "next";

import { SITE } from "@/data/site";

const OG_IMAGE = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: SITE.name };

/** Per-page title, description, canonical URL and social cards. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_PH",
      url: path,
      title: `${title} · ${SITE.name}`,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: `${title} · ${SITE.name}`, description, images: [OG_IMAGE.url] },
  };
}

export { OG_IMAGE };
