import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import RateLedger from "@/components/home/RateLedger";
import IntroSection from "@/components/home/IntroSection";
import RoomSpreads from "@/components/home/RoomSpreads";
import FacilitiesDark from "@/components/home/FacilitiesDark";
import DestinationsSection from "@/components/home/DestinationsSection";
import TestimonialsDemo from "@/components/home/TestimonialsDemo";
import CtaBand from "@/components/home/CtaBand";
import StructuredData from "@/components/seo/StructuredData";
import { getDestinations, getFacilities, getRooms, getSiteSettings, getTestimonials } from "@/lib/api";
import { buildHotelSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [site, rooms, facilities, destinations, testimonials] = await Promise.all([
    getSiteSettings(),
    getRooms(),
    getFacilities(),
    getDestinations(),
    getTestimonials(),
  ]);

  const schema = buildHotelSchema(site, rooms, facilities, siteUrl.origin);

  return (
    <>
      <StructuredData data={schema} />
      <Hero site={site} />
      <RateLedger rooms={rooms} />
      <IntroSection
        site={site}
        roomCount={rooms.length}
        facilityCount={facilities.length}
        destinationCount={destinations.length}
      />
      <RoomSpreads rooms={rooms} />
      <FacilitiesDark facilities={facilities} />
      <DestinationsSection destinations={destinations} />
      <TestimonialsDemo testimonials={testimonials} />
      <CtaBand site={site} />
    </>
  );
}
