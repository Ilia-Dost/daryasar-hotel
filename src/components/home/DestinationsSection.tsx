import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import type { Destination } from "@/types";

/** جاذبه‌های اطراف: تصویر + عنوان + فاصله + یک جمله، بدون کارت‌های سنگین */
export default function DestinationsSection({ destinations }: { destinations: Destination[] }) {
  if (destinations.length === 0) return null;

  return (
    <section className="container-page pt-24 sm:pt-28" aria-labelledby="destinations-title">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">چابهار و اطراف</p>
          <h2 id="destinations-title" className="mt-4 text-[1.75rem] leading-[1.4] sm:text-4xl sm:leading-[1.35]">
            از اتاق تا افق
          </h2>
          <p className="mt-4 text-[15.5px] leading-8 text-ink/75">
            دریاسَر نقطهٔ شروع است؛ کوه‌های مریخی، تالاب لیپار، جنگل حرا و خود دریای عمان، هر کدام یک
            نیم‌روزِ آرام از این‌جا فاصله دارند. فاصله‌ها تقریبی و نمایشی‌اند.
          </p>
        </div>
        <Link href="/facilities#destinations" className="btn btn-outline btn-sm shrink-0">
          جزئیات مقصدها
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((destination) => (
          <article key={destination.slug} className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand-100">
              {destination.image ? (
                <Image
                  src={destination.image}
                  alt={destination.title}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : null}
              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-shell/90 px-3 py-1 text-xs font-semibold text-sea-900 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                {destination.distance}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-bold">{destination.title}</h3>
            <p className="mt-2 text-sm leading-8 text-ink/75">{destination.shortDescription}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
