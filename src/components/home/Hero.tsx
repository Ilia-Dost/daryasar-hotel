import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import type { SiteSettings } from "@/types";

/**
 * هیروی تمام‌قد صفحهٔ نخست: تصویر واقعی ساحل چابهار با اسکریم تیره برای خوانایی متن.
 * تصویر با preload بارگذاری می‌شود (LCP) و روی موبایل ارتفاع کمتری دارد.
 */
export default function Hero({ site }: { site: SiteSettings }) {
  return (
    <section className="relative isolate flex min-h-[84svh] flex-col overflow-hidden bg-sea-950 text-shell sm:min-h-[88svh]">
      <Image
        src={site.heroImage}
        alt={site.heroImageAlt || site.name}
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* اسکریم برای کنتراست متن */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,38,52,0.94)_0%,rgba(11,38,52,0.62)_42%,rgba(11,38,52,0.2)_100%)]"
        aria-hidden="true"
      />

      <div className="container-page relative flex flex-1 flex-col justify-end pt-28 pb-24 sm:pb-28 lg:pt-36 lg:pb-32">
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow-light rise">اقامتگاه ساحلی · چابهار</p>

          <h1 className="rise rise-1 mt-5 text-[2.05rem] leading-[1.35] font-extrabold text-shell sm:text-5xl lg:text-[3.7rem] lg:leading-[1.3]">
            <span className="block">دریاسَر؛ جایی که صبح</span>
            <span className="block">با صدای موج شروع می‌شود</span>
          </h1>

          <p className="rise rise-2 mt-6 max-w-xl text-base leading-9 text-sand-100/85 sm:text-lg">
            {site.description}
          </p>

          <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-3">
            <Link href="/contact#booking" className="btn btn-light">
              <CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />
              رزرو اقامت
            </Link>
            <Link href="/rooms" className="btn btn-outline-light">
              دیدن اتاق‌ها و نرخ‌ها
              <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>
          </div>

          <p className="rise rise-4 mt-6 text-[13px] leading-7 text-sand-100/65">
            ثبت درخواست آنلاین است؛ رزرو پس از تأیید هتل قطعی می‌شود. رزرو نهایی از طریق واتساپ و تماس تلفنی انجام می‌گیرد.
          </p>
        </div>
      </div>
    </section>
  );
}
