import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import FacilityIcon from "@/components/ui/FacilityIcon";
import CtaBand from "@/components/home/CtaBand";
import { getDestinations, getFacilities, getSiteSettings } from "@/lib/api";
import { toPersianDigits } from "@/lib/format";
import type { Destination, Facility, FacilityCategory } from "@/types";

const title = "امکانات و تجربه‌ها";
const description =
  "امکانات هتل دریاسَر چابهار: اینترنت پرسرعت، صبحانهٔ محلی، پارکینگ اختصاصی، انتقال فرودگاهی، رستوران غذاهای دریایی و تورهای کوه‌های مریخی، تالاب لیپار، جنگل حرا و ساحل صدفی.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/facilities" },
  openGraph: {
    title: `${title} | هتل دریاسَر`,
    description,
    url: "/facilities",
    images: [{ url: "/images/gallery/dining-room.jpg", alt: "سالن غذاخوری هتل دریاسَر" }],
  },
};

const CATEGORIES: { key: FacilityCategory; title: string; blurb: string }[] = [
  {
    key: "stay",
    title: "آسایش و خدمات",
    blurb: "چیزهای ساده‌ای که روز اقامت را بی‌دغدغه می‌کنند؛ از اینترنت و صبحانه تا پارکینگ و انتقال فرودگاهی.",
  },
  {
    key: "taste",
    title: "رستوران و صبحانه",
    blurb: "از صبحانهٔ محلی تا ماهی تازه‌ای که همان روز از بازار چابهار می‌رسد؛ بدون تشریفات اضافه، با طعم دریا.",
  },
  {
    key: "experience",
    title: "تجربه و تور",
    blurb: "نیم‌روزهایی که از اتاق بیرون می‌زنید: کوه‌های مریخی، تالاب صورتی لیپار، جنگل حرا، قایق‌سواری و ساحل صدفی.",
  },
];

export default async function FacilitiesPage() {
  const [site, facilities, destinations] = await Promise.all([
    getSiteSettings(),
    getFacilities(),
    getDestinations(),
  ]);

  const grouped = CATEGORIES.map((category) => ({
    ...category,
    items: facilities.filter((facility: Facility) => facility.category === category.key),
  })).filter((category) => category.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="در دریاسَر"
        title="امکاناتی برای یک اقامت آرام"
        description="نه فهرست بلندی از خدمات تشریفاتی؛ فقط چیزهایی که واقعاً به کار یک سفر آرام کنار دریا می‌آیند و تجربه‌هایی که مسیرشان را می‌شناسیم."
        image="/images/gallery/restaurant.jpg"
        imageAlt="رستوران هتل با میزهای چوبی و نور گرم"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-6 text-sand-100/80">
          <span>{toPersianDigits(facilities.length)} امکان و تجربه</span>
          <span className="h-1 w-1 rounded-full bg-brass-400" aria-hidden="true" />
          <span>{toPersianDigits(destinations.length)} مقصد در اطراف چابهار</span>
          <span className="h-1 w-1 rounded-full bg-brass-400" aria-hidden="true" />
          <span>فاصله‌ها تقریبی و نمایشی‌اند</span>
        </div>
      </PageHero>

      {/* دسته‌بندی امکانات */}
      <div className="container-page pt-14 sm:pt-20">
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {grouped.map((category, categoryIndex) => (
            <section
              key={category.key}
              aria-labelledby={`facility-${category.key}-title`}
              className="grid gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="flex items-baseline gap-3">
                    <span className="text-[2.6rem] leading-none font-extrabold text-brass-500/70">
                      {toPersianDigits(String(categoryIndex + 1).padStart(2, "0"))}
                    </span>
                    <span className="eyebrow">دستهٔ {toPersianDigits(categoryIndex + 1)}</span>
                  </p>
                  <h2
                    id={`facility-${category.key}-title`}
                    className="mt-4 text-[1.65rem] leading-[1.4] sm:text-[2rem]"
                  >
                    {category.title}
                  </h2>
                  <p className="mt-3 max-w-md text-[15px] leading-8 text-ink/75">{category.blurb}</p>
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-sea-900/10 bg-sand-50 px-3.5 py-1.5 text-xs font-medium text-sea-800">
                    {toPersianDigits(category.items.length)} مورد در این دسته
                  </p>
                </div>
              </div>

              <ul className="divide-y divide-sea-900/10 border-y border-sea-900/10 lg:col-span-8">
                {category.items.map((facility) => (
                  <li key={facility.slug} className="flex gap-4 py-6 sm:gap-6 sm:py-7">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sea-900/10 bg-sand-50 text-sea-800 sm:h-14 sm:w-14">
                      <FacilityIcon name={facility.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold leading-8 sm:text-xl">{facility.title}</h3>
                      <p className="mt-1.5 max-w-2xl text-[15px] leading-8 text-ink/75">{facility.description}</p>
                    </div>

                    {/* اگر برای امکان تصویری ثبت شده باشد، به‌صورت قاب کوچک کنار توضیح نمایش داده می‌شود */}
                    {facility.image ? (
                      <div className="relative hidden h-20 w-28 shrink-0 self-center overflow-hidden rounded-xl bg-sand-100 sm:block">
                        <Image
                          src={facility.image}
                          alt={facility.title}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-12 rounded-2xl bg-sand-50 px-5 py-4 text-xs leading-7 text-mist">
          برخی امکانات مثل پارکینگ، اینترنت و انتقال فرودگاهی ممکن است در هتل‌های واقعی با شرایط و ساعت‌های مشخص ارائه
          شوند؛ جزئیات دقیق را هنگام رزرو از پذیرش بپرسید. این صفحه بخشی از نمونهٔ نمایشی سایت است.
        </p>
      </div>

      {/* مقصدهای اطراف */}
      {destinations.length > 0 ? (
        <section id="destinations" className="mt-20 bg-sand-50 py-20 sm:mt-24 sm:py-24">
          <div className="container-page">
            <SectionHeading
              eyebrow="چابهار و اطراف"
              title="از اتاق تا افق؛ مقصدهایی در یک نیم‌روز"
              titleId="destinations-title"
              description="دریاسَر نقطهٔ شروع است. مسیر مقصدهای معروف سواحل مکران را می‌شناسیم و می‌توانیم برای بازدید، همراه‌تان ببریم یا راهنمایی‌تان کنیم. فاصله‌ها و زمان‌ها تقریبی و نمایشی‌اند."
            />

            <div className="mt-12 sm:mt-14">
              {destinations.map((destination: Destination, index: number) => {
                const even = index % 2 === 0;
                return (
                  <article
                    key={destination.slug}
                    aria-labelledby={`destination-${destination.slug}-title`}
                    className={`grid items-center gap-7 lg:grid-cols-12 lg:gap-12 ${
                      index > 0 ? "mt-12 border-t border-sea-900/10 pt-12 lg:mt-16 lg:pt-16" : ""
                    }`}
                  >
                    <div className={`lg:col-span-5 ${even ? "" : "lg:order-2"}`}>
                      <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sand-100">
                        {destination.image ? (
                          <Image
                            src={destination.image}
                            alt={destination.title}
                            fill
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                          />
                        ) : null}
                      </div>
                    </div>

                    <div className={`lg:col-span-7 ${even ? "" : "lg:order-1"}`}>
                      <p className="inline-flex items-center gap-1.5 rounded-full border border-sea-900/10 bg-shell px-3.5 py-1 text-xs font-semibold text-sea-800">
                        <MapPin className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                        {destination.distance}
                      </p>
                      <h3
                        id={`destination-${destination.slug}-title`}
                        className="mt-4 text-2xl leading-[1.4] font-bold sm:text-[1.8rem]"
                      >
                        {destination.title}
                      </h3>
                      <p className="mt-2 text-[15px] font-medium leading-8 text-sea-700">
                        {destination.shortDescription}
                      </p>
                      <p className="mt-3 text-[15.5px] leading-9 text-ink/78">{destination.description}</p>
                      <Link href="/contact#booking" className="text-link mt-5 text-sm">
                        هماهنگی بازدید همراه با رزرو اقامت
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand site={site} />
    </>
  );
}
