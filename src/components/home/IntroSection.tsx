import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { toPersianDigits } from "@/lib/format";
import type { SiteSettings } from "@/types";

interface IntroSectionProps {
  site: SiteSettings;
  roomCount: number;
  facilityCount: number;
  destinationCount: number;
}

/** معرفی کوتاه هتل: تصویر عمودی + متن + سه عدد واقعی از داده‌های سایت */
export default function IntroSection({ site, roomCount, facilityCount, destinationCount }: IntroSectionProps) {
  const paragraphs = site.aboutText
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 2);

  const figures = [
    { value: toPersianDigits(roomCount), label: "گونهٔ اتاق، هر کدام با حال‌وهوای خود" },
    { value: toPersianDigits(facilityCount), label: "امکان، خدمت و تجربه در دل هتل" },
    { value: toPersianDigits(destinationCount), label: "مقصد دیدنی در فاصلهٔ یک نیم‌روز" },
  ];

  return (
    <section className="container-page pt-24 sm:pt-28 lg:pt-32" aria-labelledby="intro-title">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* تصویر */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand-100 sm:aspect-[5/5] lg:aspect-[4/5]">
            <Image
              src={site.aboutImage || "/images/about/dusk-bay.jpg"}
              alt={site.aboutImageAlt || "نمای خلیج چابهار"}
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* قاب کوچک تزئینی: خط افق ساحل */}
          <div className="absolute -bottom-6 -start-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-shell bg-sand-100 shadow-[0_24px_40px_-24px_rgba(18,59,80,0.5)] sm:block lg:-start-8 lg:w-52">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/about/coast-road.jpg"
                alt="جادهٔ ساحلی چابهار در امتداد دریای عمان"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>

          <span
            className="absolute -top-4 -end-2 hidden h-20 w-20 rounded-full border border-brass-500/50 lg:block"
            aria-hidden="true"
          />
        </div>

        {/* متن */}
        <div className="lg:col-span-6">
          <p className="eyebrow">دربارهٔ دریاسَر</p>
          <h2 id="intro-title" className="mt-4 text-[1.75rem] leading-[1.4] sm:text-4xl sm:leading-[1.35]">
            {site.aboutTitle}
          </h2>

          <div className="mt-6 space-y-4 text-[15.5px] leading-9 text-ink/80 sm:text-base">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-sea-900/10 pt-7">
            {figures.map((figure) => (
              <div key={figure.label}>
                <dt className="sr-only">{figure.label}</dt>
                <dd>
                  <span className="block text-3xl font-extrabold text-sea-900 sm:text-4xl">{figure.value}</span>
                  <span className="mt-1.5 block text-xs leading-6 text-mist sm:text-[13px]">{figure.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <Link href="/about" className="text-link mt-8">
            بیشتر دربارهٔ دریاسَر و چابهار
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
