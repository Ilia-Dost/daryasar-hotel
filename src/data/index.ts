import type { HotelContent } from "@/types";
import raw from "./content.json";

/**
 * دادهٔ جایگزین (fallback): اگر API بک‌اند در دسترس نباشد، سایت با همین محتوا کار می‌کند.
 * محتوای اصلی همین فایل در بک‌اند (hotel-demo/database/seeders/data/hotel-content.json) هم Seed می‌شود.
 * ویرایش محتوا در حالت اتصال به بک‌اند، از پنل مدیریت /admin انجام می‌شود.
 */
export const fallbackContent: HotelContent = raw as unknown as HotelContent;

export const demoBadgeText = "نمونه دمو";

export const demoNotice =
  "این وب‌سایت یک نمونهٔ نمایشی برای معرفی هتل دریاسَر است؛ نام هتل، نشانی، شمارهٔ تماس، نرخ‌ها، نظرهای مهمانان و جاذبه‌ها همگی نمایشی یا نمونه‌اند و رزرو انجام‌شده در آن قطعی نیست. برای بهره‌برداری واقعی، اطلاعات و تصاویر اختصاصی هتل خود را جایگزین کنید.";
