import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BedDouble, Check, Eye, Maximize2, Users } from "lucide-react";
import { formatNumber, toPersianDigits } from "@/lib/format";
import type { Room } from "@/types";

interface RoomRowProps {
  room: Room;
  index: number;
  total: number;
}

/** ردیف کامل هر اتاق در صفحهٔ «اتاق‌ها»: تصویر + همهٔ توضیحات + امکانات + نرخ */
export default function RoomRow({ room, index, total }: RoomRowProps) {
  const even = index % 2 === 0;
  const cover = room.images[0];
  const secondary = room.images[1];

  return (
    <article
      className={`grid items-start gap-9 lg:grid-cols-12 lg:gap-12 ${
        index > 0 ? "mt-16 border-t border-sea-900/10 pt-16 lg:mt-24 lg:pt-24" : ""
      }`}
      aria-labelledby={`room-${room.slug}-title`}
    >
      {/* تصاویر */}
      <div className={`lg:col-span-7 ${even ? "" : "lg:order-2"}`}>
        <div className="group relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-sand-100">
          {cover ? (
            <Link href={`/rooms/${room.slug}`} className="absolute inset-0" aria-label={`جزئیات ${room.name}`}>
              <Image
                src={cover}
                alt={`${room.name} — ${room.tagline}`}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </Link>
          ) : null}
          <span className="pointer-events-none absolute top-5 right-5 rounded-full bg-shell/90 px-3.5 py-1 text-xs font-bold text-sea-900 backdrop-blur-sm">
            {toPersianDigits(String(index + 1).padStart(2, "0"))} / {toPersianDigits(String(total).padStart(2, "0"))}
          </span>
          {secondary ? (
            <div className="pointer-events-none absolute bottom-5 left-5 hidden h-24 w-36 overflow-hidden rounded-xl border-[3px] border-shell shadow-[0_18px_30px_-18px_rgba(11,38,52,0.8)] sm:block lg:h-28 lg:w-44">
              <Image src={secondary} alt="" aria-hidden="true" fill sizes="176px" className="object-cover" />
            </div>
          ) : null}
        </div>
      </div>

      {/* متن */}
      <div className={`lg:col-span-5 ${even ? "" : "lg:order-1"}`}>
        <h2 id={`room-${room.slug}-title`} className="text-2xl leading-[1.4] font-bold sm:text-[1.85rem]">
          {room.name}
        </h2>
        <p className="mt-2 text-[15px] font-medium leading-8 text-sea-700">{room.tagline}</p>

        <div className="mt-4 space-y-3 text-[15px] leading-8 text-ink/78">
          {room.description.map((paragraph) => (
            <p key={paragraph.slice(0, 28)}>{paragraph}</p>
          ))}
        </div>

        {/* مشخصات */}
        <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3 border-y border-sea-900/10 py-5 text-[13.5px]">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-brass-700" aria-hidden="true" />
            <dt className="text-mist">ظرفیت</dt>
            <dd className="mr-auto font-semibold text-sea-900">تا {toPersianDigits(room.capacity)} نفر</dd>
          </div>
          {room.sizeSqm ? (
            <div className="flex items-center gap-2">
              <Maximize2 className="h-4 w-4 shrink-0 text-brass-700" aria-hidden="true" />
              <dt className="text-mist">متراژ</dt>
              <dd className="mr-auto font-semibold text-sea-900">{toPersianDigits(room.sizeSqm)} متر مربع</dd>
            </div>
          ) : null}
          {room.bed ? (
            <div className="flex items-center gap-2">
              <BedDouble className="h-4 w-4 shrink-0 text-brass-700" aria-hidden="true" />
              <dt className="text-mist">تخت</dt>
              <dd className="mr-auto font-semibold text-sea-900">{room.bed}</dd>
            </div>
          ) : null}
          {room.view ? (
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 shrink-0 text-brass-700" aria-hidden="true" />
              <dt className="text-mist">چشم‌انداز</dt>
              <dd className="mr-auto font-semibold text-sea-900">{room.view}</dd>
            </div>
          ) : null}
        </dl>

        {/* امکانات اتاق */}
        {room.amenities.length > 0 ? (
          <ul className="mt-5 grid grid-cols-1 gap-x-5 gap-y-2 text-[13.5px] leading-7 text-ink/80 sm:grid-cols-2">
            {room.amenities.map((amenity) => (
              <li key={amenity} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-sea-700" aria-hidden="true" />
                {amenity}
              </li>
            ))}
          </ul>
        ) : null}

        {/* نرخ و دکمه‌ها */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-baseline gap-1.5">
            <span className="text-xs text-mist">از</span>
            <span className="text-[1.55rem] font-extrabold text-sea-900">{formatNumber(room.pricePerNight)}</span>
            <span className="text-xs text-mist">تومان / هر شب</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href={`/rooms/${room.slug}`} className="text-link text-sm">
              تصاویر و جزئیات کامل
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`/contact?room=${room.slug}#booking`} className="btn btn-primary btn-sm">
              رزرو این اتاق
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
