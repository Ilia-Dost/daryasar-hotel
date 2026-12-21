import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BedDouble, Eye, Maximize2, Users } from "lucide-react";
import { formatNumber, toPersianDigits } from "@/lib/format";
import type { Room } from "@/types";

/** معرفی اتاق‌ها به‌صورت ردیف‌های سرمقاله‌ای (نه شبکهٔ کارت‌های تکراری) */
export default function RoomSpreads({ rooms }: { rooms: Room[] }) {
  if (rooms.length === 0) return null;

  return (
    <section className="container-page pt-24 sm:pt-28 lg:pt-32" aria-labelledby="rooms-title">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">اتاق‌ها</p>
          <h2 id="rooms-title" className="mt-4 text-[1.75rem] leading-[1.4] sm:text-4xl sm:leading-[1.35]">
            اتاق‌هایی که پنجره‌شان به آب باز می‌شود
          </h2>
          <p className="mt-4 text-[15.5px] leading-8 text-ink/75">
            سه گونه اقامت، از یک اتاق ساده و روشن تا سوئیتی دو اتاقه برای خانواده. هر کدام چیزی دارد که در
            خانه کم بود: آرامش، آب، و صبحی که دیر شروع می‌شود.
          </p>
        </div>
        <Link href="/rooms" className="btn btn-outline btn-sm shrink-0">
          همهٔ اتاق‌ها و نرخ‌ها
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 sm:mt-14">
        {rooms.map((room, index) => {
          const even = index % 2 === 0;
          const cover = room.images[0];

          return (
            <article
              key={room.slug}
              className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
                index > 0 ? "mt-14 border-t border-sea-900/10 pt-14 lg:mt-20 lg:pt-20" : ""
              }`}
            >
              {/* تصویر */}
              <div className={`relative lg:col-span-7 ${even ? "" : "lg:order-2"}`}>
                <div className="group relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-sand-100">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={`${room.name} — ${room.tagline}`}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  ) : null}
                  <span className="absolute top-5 right-5 rounded-full bg-shell/90 px-3.5 py-1 text-xs font-bold text-sea-900 backdrop-blur-sm">
                    {toPersianDigits(String(index + 1).padStart(2, "0"))} / {toPersianDigits(String(rooms.length).padStart(2, "0"))}
                  </span>
                </div>
              </div>

              {/* متن */}
              <div className={`lg:col-span-5 ${even ? "" : "lg:order-1"}`}>
                <h3 className="text-2xl leading-[1.4] font-bold sm:text-[1.7rem]">{room.name}</h3>
                <p className="mt-2 text-[15px] font-medium leading-8 text-sea-700">{room.tagline}</p>

                {room.description[0] ? (
                  <p className="mt-4 text-[15px] leading-8 text-ink/75">{room.description[0]}</p>
                ) : null}

                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-[13.5px] text-mist">
                  <li className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-brass-700" aria-hidden="true" />
                    تا {toPersianDigits(room.capacity)} مهمان
                  </li>
                  {room.sizeSqm ? (
                    <li className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-4 w-4 text-brass-700" aria-hidden="true" />
                      {toPersianDigits(room.sizeSqm)} متر مربع
                    </li>
                  ) : null}
                  {room.bed ? (
                    <li className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-brass-700" aria-hidden="true" />
                      {room.bed}
                    </li>
                  ) : null}
                  {room.view ? (
                    <li className="inline-flex items-center gap-1.5">
                      <Eye className="h-4 w-4 text-brass-700" aria-hidden="true" />
                      {room.view}
                    </li>
                  ) : null}
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-sea-900/15 pt-5">
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-xs text-mist">از</span>
                    <span className="text-xl font-extrabold text-sea-900">{formatNumber(room.pricePerNight)}</span>
                    <span className="text-xs text-mist">تومان / هر شب</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link href={`/contact?room=${room.slug}#booking`} className="text-link text-sm">
                      رزرو این اتاق
                    </Link>
                    <Link href={`/rooms/${room.slug}`} className="btn btn-primary btn-sm">
                      جزئیات اتاق
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
