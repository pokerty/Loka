import type { MetadataRoute } from "next";
import { demoPosts } from "@/lib/demo-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://loka.example";
  const places = [...new Set(demoPosts.map((post) => post.place.slug))];

  return [
    { url: baseUrl, changeFrequency: "always", priority: 1 },
    ...demoPosts.map((post) => ({ url: `${baseUrl}/post/${post.id}`, changeFrequency: "daily" as const, priority: 0.8 })),
    ...places.map((slug) => ({ url: `${baseUrl}/place/${slug}`, changeFrequency: "daily" as const, priority: 0.6 })),
  ];
}
