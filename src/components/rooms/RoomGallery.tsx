"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import { toPersianDigits } from "@/lib/format";

interface RoomGalleryProps {
  images: string[];
  name: string;
}

/** گالری تصاویر اتاق در صفحهٔ جزئیات: تصویر بزرگ + تصاویر کوچک، با لایت‌باکس کیبوردپذیر */
export default function RoomGallery({ images, name }: RoomGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  const items: LightboxItem[] = images.map((src, i) => ({
    src,
    alt: `${name} — تصویر ${toPersianDigits(i + 1)}`,
    title: name,
    caption: `${name} · تصویر ${toPersianDigits(i + 1)} از ${toPersianDigits(images.length)}`,
  }));

  const cover = images[0];
  const rest = images.slice(1, 3);

  const tileClass =
    "group relative block overflow-hidden rounded-2xl bg-sand-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-500";

  return (
    <>
      <div className={`grid gap-3 sm:gap-4 ${rest.length > 0 ? "grid-cols-2" : "grid-cols-1"}`}>
        <button
          type="button"
          onClick={() => setIndex(0)}
          className={`${tileClass} ${rest.length > 0 ? "col-span-2 aspect-[16/9]" : "aspect-[16/10]"}`}
          aria-label={`نمایش بزرگ تصویر اصلی ${name}`}
        >
          <Image
            src={cover}
            alt={`${name} — نمای اصلی`}
            fill
            sizes="(min-width: 1024px) 50vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-sea-950/70 px-3 py-1.5 text-[11px] font-medium text-shell backdrop-blur-sm">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            بزرگ‌نمایی
          </span>
        </button>

        {rest.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i + 1)}
            className={`${tileClass} aspect-[16/10]`}
            aria-label={`نمایش بزرگ تصویر ${toPersianDigits(i + 2)} ${name}`}
          >
            <Image
              src={src}
              alt={`${name} — تصویر ${toPersianDigits(i + 2)}`}
              fill
              sizes="(min-width: 1024px) 23vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 flex items-end justify-start bg-[linear-gradient(to_top,rgba(11,38,52,0.5),transparent_45%)] p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 className="h-4 w-4 text-shell" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <p className="mt-3 text-xs leading-6 text-mist">
        برای دیدن تصاویر در اندازهٔ بزرگ روی آن‌ها بزنید؛ در لایت‌باکس با کلیدهای جهت‌دار ورق بزنید و با Esc ببندید.
      </p>

      <Lightbox
        items={items}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
        label={`گالری تصاویر ${name}`}
      />
    </>
  );
}
