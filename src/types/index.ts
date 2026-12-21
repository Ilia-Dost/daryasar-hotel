// انواع مشترک داده‌های هتل — هم‌راستا با خروجی API لاراول (hotel-demo)

export interface SiteSettings {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  checkInTime: string;
  checkOutTime: string;
  heroImage: string;
  heroImageAlt: string;
  aboutImage: string;
  aboutImageAlt: string;
  aboutTitle: string;
  aboutText: string;
  bookingNotice: string;
  seoTitle: string;
  seoDescription: string;
}

export interface Room {
  id?: number;
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  capacity: number;
  sizeSqm: number | null;
  bed: string;
  view: string;
  pricePerNight: number;
  amenities: string[];
  images: string[];
}

export type FacilityCategory = "stay" | "taste" | "experience";

export interface Facility {
  id?: number;
  slug: string;
  title: string;
  description: string;
  category: FacilityCategory;
  icon: string;
  image: string | null;
}

export interface Destination {
  id?: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  distance: string;
  image: string | null;
}

/** متن نمونهٔ نمایشی؛ واقعی نیست و در داده ساخت‌یافتهٔ سایت استفاده نمی‌شود */
export interface Testimonial {
  id?: number;
  author: string;
  city: string;
  trip: string;
  quote: string;
}

export type GalleryCategory = "hotel" | "rooms" | "dining" | "nature";

export interface GalleryItem {
  id?: number;
  title: string;
  caption: string;
  category: GalleryCategory;
  image: string;
}

export interface HotelContent {
  site: SiteSettings;
  rooms: Room[];
  facilities: Facility[];
  destinations: Destination[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
}

/** بدنهٔ درخواست رزرو که به API بک‌اند فرستاده می‌شود */
export interface BookingInput {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomSlug: string;
  notes: string;
}

/** پاسخ موفق ثبت درخواست رزرو (غیرقطعی) */
export interface BookingConfirmation {
  reference: string;
  status: string;
  statusLabel?: string;
  roomName: string;
  roomSlug?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  estimatedTotal: number;
  pricePerNight?: number;
}

export interface ApiErrorBody {
  message?: string;
  errors?: Record<string, string[]>;
  code?: string;
}
