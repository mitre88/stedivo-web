import type {MetadataRoute} from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stedivo-web.vercel.app";
const locales = ["", "/es", "/fr"];
const paths = ["", "/privacy", "/support", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}${locale}${path || "/"}`,
      lastModified: new Date("2026-08-08"),
      changeFrequency: path ? "monthly" as const : "weekly" as const,
      priority: path ? 0.7 : 1
    }))
  );
}
