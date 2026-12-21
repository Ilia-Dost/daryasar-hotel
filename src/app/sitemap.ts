import type { MetadataRoute } from "next";
import { fallbackContent } from "@/data";
import { getRooms } from "@/lib/api";
import { siteUrl } from "@/lib/site";

// تاریخ ثابت (نه new Date در زمان اجرا) تا خروجی sitemap قطعی و قابل‌تکرار بماند
const LAST_MODIFIED = new Date("2026-12-20T00:00:00.000Z");

function absolute(path: string): string {
  return new URL(path, siteUrl).toString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rooms = await getRooms().catch(() => fallbackContent.rooms);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absolute("/"), lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: absolute("/rooms"), lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: absolute("/facilities"), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: absolute("/gallery"), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: absolute("/about"), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
    { url: absolute("/contact"), lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: absolute("/credits"), lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
  ];

  const roomRoutes: MetadataRoute.Sitemap = rooms.map((room) => ({
    url: absolute(`/rooms/${room.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...roomRoutes];
}
