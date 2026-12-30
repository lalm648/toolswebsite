import type { MetadataRoute } from "next";
import { categories, tools } from "@/lib/data/tools";
import { brahuiPages } from "@/lib/data/brahui-topics";
import { byLetter } from "@/lib/data/brahui-browse";
import { readDictionaryRows, readWordPages } from "@/lib/data/brahui-source";
import { siteUrl } from "@/lib/seo/metadata";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredLastModified = process.env.NEXT_PUBLIC_SITE_UPDATED_AT;
  const lastModified = configuredLastModified ? new Date(configuredLastModified) : undefined;

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...categories.map((category) => ({
      url: `${siteUrl}${category.href}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...tools.map((tool) => ({
      url: `${siteUrl}${tool.href}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...brahuiPages.filter((page) => !tools.some((tool) => tool.href === page.href)).map((page) => ({
      url: `${siteUrl}${page.href}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...byLetter(readDictionaryRows()).map(({ letter }) => ({
      url: `${siteUrl}/tools/dictionary/brahui-dictionary/letter/${letter}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...readWordPages().map((page) => ({
      url: `${siteUrl}/tools/dictionary/brahui-dictionary/${page.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
