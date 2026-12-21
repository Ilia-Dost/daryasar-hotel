import { formatNumber } from "@/lib/format";
import type { Facility, Room, SiteSettings } from "@/types";

/** آدرس مطلق برای فیلدهای تصویری Schema.org */
function absolute(src: string, base: string): string {
  try {
    return new URL(src, base).toString();
  } catch {
    return src;
  }
}

/**
 * داده ساخت‌یافتهٔ Hotel فقط با اطلاعات قابل‌مشاهده/قابل‌تأییدِ همین سایت.
 * عمداً هیچ فیلد aggregateRating یا review ندارد، چون نرخ‌دهی و نظرها در این پروژهٔ نمایشی واقعی نیستند.
 */
export function buildHotelSchema(site: SiteSettings, rooms: Room[], facilities: Facility[], url: string) {
  const prices = rooms.map((room) => room.pricePerNight).filter((price) => price > 0);
  const images = [site.heroImage, site.aboutImage, ...rooms.flatMap((room) => room.images)]
    .filter(Boolean)
    .map((src) => absolute(src, url));

  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${url}#hotel`,
    name: site.name,
    alternateName: "Daryasar Hotel (demo)",
    description: site.description,
    url,
    image: images.slice(0, 8),
    telephone: site.phoneHref,
    email: site.email,
    ...(prices.length > 0
      ? {
          priceRange: `از ${formatNumber(Math.min(...prices))} تا ${formatNumber(Math.max(...prices))} تومان به ازای هر شب`,
        }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: site.city,
      addressRegion: "سیستان و بلوچستان",
      addressCountry: "IR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.2919,
      longitude: 60.6431,
    },
    checkinTime: site.checkInTime,
    checkoutTime: site.checkOutTime,
    amenityFeature: facilities.map((facility) => ({
      "@type": "LocationFeatureSpecification",
      name: facility.title,
      value: true,
    })),
  };
}
