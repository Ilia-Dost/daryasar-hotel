import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { fallbackContent } from "@/data";
import type { Destination, Facility, GalleryItem, Room, SiteSettings, Testimonial } from "@/types";

// آدرس API لاراول؛ در استقرار واقعی در متغیر محیطی BACKEND_API_URL تنظیم می‌شود
const TIMEOUT_MS = 1800;

export function backendApiBase(): string {
  return (process.env.BACKEND_API_URL ?? "http://localhost:8000/api").replace(/\/+$/, "");
}

async function fetchObject<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${backendApiBase()}${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: unknown };
    return json && typeof json.data === "object" && json.data !== null ? (json.data as T) : null;
  } catch {
    return null;
  }
}

async function fetchCollection<T>(path: string): Promise<T[] | null> {
  try {
    const res = await fetch(`${backendApiBase()}${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: unknown };
    return Array.isArray(json.data) ? (json.data as T[]) : null;
  } catch {
    return null;
  }
}

// «use cache» خروجی را برای همهٔ صفحات مشترک کش می‌کند؛ اگر بک‌اند خاموش باشد، دادهٔ جایگزین محلی برگردانده و کش می‌شود.
// cacheLife('minutes') یعنی تغییرات پنل مدیریت حداکثر حدود یک دقیقه بعد در سایت دیده می‌شوند.

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("site-settings");
  cacheLife("minutes");

  const data = await fetchObject<SiteSettings>("/site");
  return data && typeof data.name === "string" && data.name !== "" ? data : fallbackContent.site;
}

export async function getRooms(): Promise<Room[]> {
  "use cache";
  cacheTag("rooms");
  cacheLife("minutes");

  const data = await fetchCollection<Room>("/rooms");
  return data ?? fallbackContent.rooms;
}

export async function getRoom(slug: string): Promise<Room | null> {
  "use cache";
  cacheTag("rooms");
  cacheLife("minutes");

  const data = await fetchCollection<Room>("/rooms");
  const rooms = data ?? fallbackContent.rooms;
  return rooms.find((room) => room.slug === slug) ?? null;
}

export async function getFacilities(): Promise<Facility[]> {
  "use cache";
  cacheTag("facilities");
  cacheLife("minutes");

  const data = await fetchCollection<Facility>("/facilities");
  return data ?? fallbackContent.facilities;
}

export async function getDestinations(): Promise<Destination[]> {
  "use cache";
  cacheTag("destinations");
  cacheLife("minutes");

  const data = await fetchCollection<Destination>("/destinations");
  return data ?? fallbackContent.destinations;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag("testimonials");
  cacheLife("minutes");

  const data = await fetchCollection<Testimonial>("/testimonials");
  return data ?? fallbackContent.testimonials;
}

export async function getGallery(): Promise<GalleryItem[]> {
  "use cache";
  cacheTag("gallery");
  cacheLife("minutes");

  const data = await fetchCollection<GalleryItem>("/gallery");
  return data ?? fallbackContent.gallery;
}
