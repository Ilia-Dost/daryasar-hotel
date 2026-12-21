"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import { toPersianDigits } from "@/lib/format";
import type { GalleryCategory, GalleryItem } from "@/types";

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  hotel: "هتل و فضاها",
  rooms: "اتاق‌ها",
  dining: "غذا و رستوران",
  nature: "طبیعت و ساحل",
};

const FILTERS: { key: "all" | GalleryCategory; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "hotel", label: "هتل و فضاها" },
  { key: "rooms", label: "اتاق‌ها" },
  { key: "dining", label: "غذا و رستوران" },
  { key: "nature", label: "طبیعت و ساحل" },
];

// ریتم موزاییک: هر ۶ تصویر یک الگوی تکرارشوندهٔ نامتقارن (بدون شبکهٔ کارت‌های یکسان)
const PATTERN = [
  "col-span-2 row-span-2 lg:row-span-3",
  "col-span-1 row-span-2",
  "col-span-1 row-span-2",
  "col-span-2 row-span-2",
  "col-span-1 row-span-2",
  "col-span-1 row-span-2",
];

/**
 * کاوشگر گالری: فیلتر دسته‌بندی + موزاییک تصاویر + لایت‌باکس.
 * شمارهٔ تصویر در لایت‌باکس به فهرست فیلترشدهٔ فعلی اشاره دارد.
 */
export default function GalleryExplorer({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [index, setIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>([["all", items.length]]);
    for (const item of items) map.set(item.category, (map.get(item.category) ?? 0) + 1);
    return map;
  }, [items]);

  const lightboxItems: LightboxItem[] = filtered.map((item) => ({
    src: item.image,
    alt: `${item.title} — ${item.caption}`,
    title: item.title,
    caption: item.caption,
    badge: CATEGORY_LABELS[item.category],
  }));

  function changeFilter(next: "all" | GalleryCategory) {
    setIndex(null);
    setFilter(next);
  }

  return (
    <div>
      {/* فیلترها */}
      <div className="flex flex-col gap-4 border-b border-sea-900/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر دسته‌بندی تصاویر">
          {FILTERS.map((item) => {
            const active = filter === item.key;
            const count = counts.get(item.key) ?? 0;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => changeFilter(item.key)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                  active
                    ? "border-sea-900 bg-sea-900 font-bold text-shell"
                    : "border-sea-900/15 text-ink/75 hover:border-sea-900/40 hover:bg-sand-50 hover:text-sea-900"
                }`}
              >
                {item.label}
                <span
                  className={`text-[11px] tabular-nums ${active ? "text-sand-200/80" : "text-mist"}`}
                  aria-hidden="true"
                >
                  {toPersianDigits(count)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs leading-6 text-mist" aria-live="polite">
          {toPersianDigits(filtered.length)} تصویر
          {filter === "all" ? " در همهٔ بخش‌ها" : ` در «${CATEGORY_LABELS[filter]}»`}
        </p>
      </div>

      {/* موزاییک تصاویر */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-sea-900/20 p-12 text-center text-sm text-mist">
          در این دسته‌بندی هنوز تصویری ثبت نشده است.
        </div>
      ) : (
        <div className="mt-8 grid auto-rows-[6.75rem] grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[9.5rem] lg:grid-cols-4">
          {filtered.map((item, i) => (
            <button
              key={`${item.image}-${item.title}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`نمایش بزرگ تصویر: ${item.title}`}
              className={`group relative isolate block overflow-hidden rounded-2xl bg-sand-100 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-500 ${
                PATTERN[i % PATTERN.length]
              }`}
            >
              <Image
                src={item.image}
                alt={`${item.title} — ${item.caption}`}
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />

              {/* گرادیان پایین برای خوانایی عنوان */}
              <span
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,38,52,0.82)_0%,rgba(11,38,52,0.12)_46%,transparent_70%)]"
                aria-hidden="true"
              />

              {/* برچسب دسته‌بندی */}
              <span className="absolute top-3 right-3 hidden rounded-full bg-shell/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-sea-900 backdrop-blur-sm sm:inline-flex">
                {CATEGORY_LABELS[item.category]}
              </span>

              {/* آیکون بزرگ‌نمایی */}
              <span
                className="absolute top-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-sea-950/55 text-shell opacity-100 backdrop-blur-sm transition-opacity duration-300 group-hover:bg-sea-950/80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>

              <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <span className="block text-[13px] leading-6 font-bold text-shell sm:text-[15px]">{item.title}</span>
                <span className="mt-0.5 line-clamp-1 hidden text-xs leading-6 text-sand-100/75 sm:block">
                  {item.caption}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      <p className="mt-6 text-xs leading-7 text-mist">
        روی هر تصویر بزنید تا در اندازهٔ بزرگ باز شود؛ در لایت‌باکس با کلیدهای جهت‌دار تصویر بعدی و قبلی را ببینید و با
        Esc ببندید.
      </p>

      <Lightbox
        items={lightboxItems}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
        label="گالری تصاویر هتل دریاسَر"
      />
    </div>
  );
}
