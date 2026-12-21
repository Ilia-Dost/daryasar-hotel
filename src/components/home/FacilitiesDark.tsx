import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TideMark from "@/components/ui/TideMark";
import FacilityIcon from "@/components/ui/FacilityIcon";
import type { Facility } from "@/types";

/** بخش تیرهٔ امکانات: تصویر رستوران + فهرست امکانات با خطوط مویی و آیکون‌های Lucide */
export default function FacilitiesDark({ facilities }: { facilities: Facility[] }) {
  if (facilities.length === 0) return null;

  const highlight =
    facilities.find((item) => item.slug === "seafood-restaurant" && item.image) ??
    facilities.find((item) => item.image);

  return (
    <section className="relative mt-24 overflow-hidden bg-sea-950 py-20 text-sand-100 sm:mt-28 sm:py-24 lg:py-28">
      {/* نشان بزرگ جزر و مد به‌عنوان نقش پس‌زمینه */}
      <TideMark
        className="pointer-events-none absolute -bottom-28 -left-20 h-[28rem] w-[28rem] -rotate-6 text-sand-200/[0.04]"
      />

      <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* تصویر */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sea-900">
            {highlight?.image ? (
              <Image
                src={highlight.image}
                alt={`${highlight.title}؛ ماهی و غذای دریایی تازه`}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            ) : null}
            <div
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,38,52,0.82)_0%,rgba(11,38,52,0)_55%)]"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="text-xs font-semibold text-brass-400">از رستوران تا ایوان</p>
              <p className="mt-2 text-lg font-bold leading-8 text-shell">
                ماهی روز از بازار چابهار، چای تازه و ایوانی که رو به آب باز است.
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-8 text-sand-100/60">
            همهٔ امکانات و تجربه‌ها را می‌توانید هم‌زمان با رزرو اتاق هماهنگ کنید؛ تیم پذیرش برای چیدن
            برنامهٔ روزهای اقامت‌تان کنارتان است.
          </p>
        </div>

        {/* فهرست امکانات */}
        <div className="lg:col-span-7">
          <p className="eyebrow eyebrow-light">امکانات و تجربه‌ها</p>
          <h2 className="mt-4 text-[1.75rem] leading-[1.4] text-shell sm:text-4xl sm:leading-[1.35]">
            امکانات، بدون شلوغی
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] leading-8 text-sand-100/70">
            نه فهرست بلندی از خدمات تشریفاتی؛ فقط چیزهایی که واقعاً به کار یک سفر آرام کنار دریا می‌آیند.
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {facilities.map((facility) => (
              <li key={facility.slug} className="flex gap-4 border-t border-sand-200/15 pt-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sand-200/20 text-brass-400">
                  <FacilityIcon name={facility.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-shell">{facility.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-sand-100/65">{facility.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link href="/facilities" className="btn btn-outline-light mt-11">
            همهٔ امکانات و تورها
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
